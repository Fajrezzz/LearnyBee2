'use client';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CalendarDays, Check, Clock, Plus, Trash2, Pencil, Bell, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Field, Input, Select, Textarea } from '@/components/ui/Field';
import { Alert } from '@/components/ui/Feedback';
import { Pill } from '@/components/ui/Badges';
import { Modal } from '@/components/ui/Modal';
import { createClient } from '@/lib/supabase/client';
import type { PlannerTask } from '@/lib/types';
import { cn, todayISO } from '@/lib/utils';

const SUBJECT_OPTIONS = ['Matematika', 'IPA', 'IPS', 'Bahasa Indonesia', 'Bahasa Inggris', 'UTBK', 'Kuliah', 'Lainnya'];

type FormState = {
  title: string;
  subject: string;
  due_date: string;
  start_time: string;
  duration_minutes: number;
  note: string;
  reminder: boolean;
};

const emptyForm = (date = todayISO()): FormState => ({
  title: '',
  subject: 'Matematika',
  due_date: date,
  start_time: '',
  duration_minutes: 30,
  note: '',
  reminder: false,
});

export function PlannerClient({ initialTasks }: { initialTasks: PlannerTask[] }) {
  const router = useRouter();
  const [tasks, setTasks] = useState(initialTasks);
  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedDate, setSelectedDate] = useState(todayISO());
  const [form, setForm] = useState<FormState>(emptyForm());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const view = useMemo(() => {
    const base = new Date();
    base.setDate(1);
    base.setMonth(base.getMonth() + monthOffset);
    const year = base.getFullYear();
    const month = base.getMonth();
    const firstWeekday = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const cells: (string | null)[] = Array.from({ length: firstWeekday === 0 ? 6 : firstWeekday - 1 }, () => null);
    for (let d = 1; d <= daysInMonth; d += 1) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      cells.push(iso);
    }
    return {
      label: base.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' }),
      cells,
    };
  }, [monthOffset]);

  const byDate = useMemo(() => {
    const map = new Map<string, PlannerTask[]>();
    tasks.forEach((task) => {
      const list = map.get(task.due_date) ?? [];
      list.push(task);
      map.set(task.due_date, list);
    });
    return map;
  }, [tasks]);

  const dayTasks = byDate.get(selectedDate) ?? [];
  const upcoming = [...tasks].filter((t) => !t.done).sort((a, b) => a.due_date.localeCompare(b.due_date)).slice(0, 5);

  function validate(state: FormState) {
    if (state.title.trim().length < 2) return 'Judul minimal 2 karakter.';
    if (!/^\d{4}-\d{2}-\d{2}$/.test(state.due_date)) return 'Tanggal tidak valid.';
    if (state.duration_minutes < 5 || state.duration_minutes > 600) return 'Durasi antara 5 dan 600 menit.';
    return null;
  }

  async function save() {
    const invalid = validate(form);
    if (invalid) {
      setError(invalid);
      return;
    }
    setBusy(true);
    setError(null);
    const supabase = createClient();
    const { data: userData } = await supabase.auth.getUser();
    if (!userData.user) {
      setError('Sesi berakhir. Silakan masuk kembali.');
      setBusy(false);
      return;
    }
    const payload = {
      user_id: userData.user.id,
      title: form.title.trim(),
      subject: form.subject || null,
      due_date: form.due_date,
      start_time: form.start_time || null,
      duration_minutes: form.duration_minutes,
      note: form.note.trim() || null,
      reminder: form.reminder,
    };
    if (editingId) {
      const { error: err } = await supabase.from('planner_tasks').update(payload).eq('id', editingId).eq('user_id', userData.user.id);
      if (err) {
        setError(`Gagal memperbarui: ${err.message}`);
        setBusy(false);
        return;
      }
      setTasks((prev) => prev.map((t) => (t.id === editingId ? { ...t, ...payload } as PlannerTask : t)));
      setNotice('Jadwal diperbarui.');
    } else {
      const { data, error: err } = await supabase.from('planner_tasks').insert(payload).select('*').maybeSingle();
      if (err) {
        setError(`Gagal menyimpan: ${err.message}`);
        setBusy(false);
        return;
      }
      setTasks((prev) => [...prev, data as PlannerTask]);
      setNotice('Jadwal belajar ditambahkan.');
    }
    setBusy(false);
    setModalOpen(false);
    setEditingId(null);
    setForm(emptyForm(selectedDate));
    router.refresh();
  }

  async function toggleDone(task: PlannerTask) {
    const supabase = createClient();
    const nextDone = !task.done;
    setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, done: nextDone } : t)));
    const { error: err } = await supabase.from('planner_tasks').update({ done: nextDone }).eq('id', task.id);
    if (err) {
      setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, done: task.done } : t)));
      setError(`Gagal memperbarui status: ${err.message}`);
    } else {
      router.refresh();
    }
  }

  async function remove(task: PlannerTask) {
    const supabase = createClient();
    const snapshot = tasks;
    setTasks((prev) => prev.filter((t) => t.id !== task.id));
    const { error: err } = await supabase.from('planner_tasks').delete().eq('id', task.id);
    if (err) {
      setTasks(snapshot);
      setError(`Gagal menghapus: ${err.message}`);
    } else {
      setNotice('Jadwal dihapus.');
      router.refresh();
    }
  }

  function openEdit(task: PlannerTask) {
    setEditingId(task.id);
    setForm({
      title: task.title,
      subject: task.subject ?? 'Lainnya',
      due_date: task.due_date,
      start_time: task.start_time ? String(task.start_time).slice(0, 5) : '',
      duration_minutes: task.duration_minutes,
      note: task.note ?? '',
      reminder: task.reminder,
    });
    setModalOpen(true);
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <Pill tone="lavender">
            <CalendarDays className="h-3.5 w-3.5" aria-hidden /> Study Planner
          </Pill>
          <h1 className="mt-3 h-serif-lg">Atur jadwal belajarmu</h1>
          <p className="lead mt-2 max-w-2xl">
            Catat jadwal, tugas, dan tenggat. Semua jadwal disimpan pada akunmu dan tidak dapat dilihat pengguna lain.
          </p>
        </div>
        <Button
          onClick={() => {
            setEditingId(null);
            setForm(emptyForm(selectedDate));
            setModalOpen(true);
          }}
        >
          <Plus className="h-4 w-4" aria-hidden /> Tambah jadwal
        </Button>
      </div>

      {error && <Alert tone="error">{error}</Alert>}
      {notice && <Alert tone="success">{notice}</Alert>}

      <div className="grid gap-4 lg:grid-cols-[1.3fr_0.7fr]">
        <Card className="card-pad">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-lg font-semibold capitalize text-purple-deep">{view.label}</h2>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setMonthOffset((v) => v - 1)}
                className="grid h-8 w-8 place-items-center rounded-full border border-line bg-white text-purple-deep hover:bg-lavender"
                aria-label="Bulan sebelumnya"
              >
                <ChevronLeft className="h-4 w-4 flip" aria-hidden />
              </button>
              <button
                onClick={() => {
                  setMonthOffset(0);
                  setSelectedDate(todayISO());
                }}
                className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-purple-deep hover:bg-lavender"
              >
                Hari ini
              </button>
              <button
                onClick={() => setMonthOffset((v) => v + 1)}
                className="grid h-8 w-8 place-items-center rounded-full border border-line bg-white text-purple-deep hover:bg-lavender"
                aria-label="Bulan berikutnya"
              >
                <ChevronRight className="h-4 w-4 flip" aria-hidden />
              </button>
            </div>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-1 text-center text-[0.6rem] font-bold uppercase tracking-wider text-ink/45">
            {['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {view.cells.map((iso, i) => {
              if (!iso) return <span key={`empty-${i}`} />;
              const count = byDate.get(iso)?.length ?? 0;
              const isToday = iso === todayISO();
              const isSelected = iso === selectedDate;
              return (
                <button
                  key={iso}
                  onClick={() => setSelectedDate(iso)}
                  className={cn(
                    'relative flex aspect-square flex-col items-center justify-center rounded-xl text-xs font-semibold transition sm:text-sm',
                    isSelected ? 'bg-purple text-white' : isToday ? 'bg-honey/30 text-purple-deep' : 'hover:bg-lavender/60 text-ink/80',
                  )}
                  aria-label={`${iso}${count ? `, ${count} jadwal` : ''}`}
                  aria-pressed={isSelected}
                >
                  {Number(iso.slice(8))}
                  {count > 0 && (
                    <span className={cn('mt-0.5 h-1 w-1 rounded-full', isSelected ? 'bg-white' : 'bg-purple')} aria-hidden />
                  )}
                </button>
              );
            })}
          </div>
        </Card>

        <Card className="card-pad">
          <h2 className="font-sans text-sm font-bold text-purple-deep">
            Jadwal {new Date(selectedDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long' })}
          </h2>
          {dayTasks.length === 0 ? (
            <p className="mt-3 rounded-2xl border border-dashed border-line p-4 text-center text-xs text-ink/60">
              Belum ada jadwal pada tanggal ini.
            </p>
          ) : (
            <ul className="mt-3 space-y-2">
              {dayTasks.map((task) => (
                <li key={task.id} className={cn('rounded-2xl border p-3', task.done ? 'border-emerald-200 bg-emerald-50/60' : 'border-line bg-white')}>
                  <div className="flex items-start justify-between gap-2">
                    <button onClick={() => toggleDone(task)} className="flex min-w-0 items-start gap-2 text-left" aria-label={task.done ? 'Tandai belum selesai' : 'Tandai selesai'}>
                      <span className={cn('mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border', task.done ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-line')}>
                        {task.done && <Check className="h-3 w-3" aria-hidden />}
                      </span>
                      <span className="min-w-0">
                        <span className={cn('block text-sm font-semibold', task.done ? 'text-ink/50 line-through' : 'text-purple-deep')}>{task.title}</span>
                        <span className="mt-0.5 block text-[0.68rem] text-ink/60">
                          {task.subject ?? 'Umum'} · {task.start_time ? `${String(task.start_time).slice(0, 5)} · ` : ''}
                          {task.duration_minutes} menit {task.reminder ? '· pengingat aktif' : ''}
                        </span>
                      </span>
                    </button>
                    <div className="flex shrink-0 gap-1">
                      <button onClick={() => openEdit(task)} className="rounded-lg p-1 text-ink/40 hover:bg-lavender hover:text-purple" aria-label="Edit jadwal">
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button onClick={() => remove(task)} className="rounded-lg p-1 text-ink/40 hover:bg-rose-50 hover:text-rose-600" aria-label="Hapus jadwal">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  {task.note && <p className="mt-2 rounded-lg bg-lavender/40 p-2 text-[0.68rem] leading-relaxed text-ink/75">{task.note}</p>}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-4 border-t border-line pt-3">
            <h3 className="text-[0.65rem] font-bold uppercase tracking-wider text-ink/50">Tenggat terdekat</h3>
            {upcoming.length === 0 ? (
              <p className="mt-1.5 text-xs text-ink/60">Tidak ada tenggat aktif.</p>
            ) : (
              <ul className="mt-1.5 space-y-1">
                {upcoming.map((task) => (
                  <li key={task.id} className="flex items-center justify-between gap-2 text-xs">
                    <button onClick={() => setSelectedDate(task.due_date)} className="min-w-0 truncate text-left font-semibold text-purple-deep hover:underline">
                      {task.title}
                    </button>
                    <span className="shrink-0 text-ink/55">{task.due_date.slice(8)}/{task.due_date.slice(5, 7)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </Card>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? 'Edit jadwal' : 'Tambah jadwal belajar'}
        footer={
          <>
            <Button variant="outline" onClick={() => setModalOpen(false)}>
              Batal
            </Button>
            <Button onClick={save} loading={busy}>
              {editingId ? 'Simpan perubahan' : 'Tambah jadwal'}
            </Button>
          </>
        }
      >
        <div className="space-y-3">
          {error && <Alert tone="error">{error}</Alert>}
          <Field label="Judul" htmlFor="title" required>
            <Input id="title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Misalnya: Latihan soal persamaan linear" />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Mata pelajaran" htmlFor="subject">
              <Select id="subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })}>
                {SUBJECT_OPTIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Tanggal" htmlFor="due_date" required>
              <Input id="due_date" type="date" value={form.due_date} onChange={(e) => setForm({ ...form, due_date: e.target.value })} />
            </Field>
            <Field label="Jam mulai" htmlFor="start_time">
              <Input id="start_time" type="time" value={form.start_time} onChange={(e) => setForm({ ...form, start_time: e.target.value })} />
            </Field>
            <Field label="Durasi (menit)" htmlFor="duration" required>
              <Input
                id="duration"
                type="number"
                min={5}
                max={600}
                value={form.duration_minutes}
                onChange={(e) => setForm({ ...form, duration_minutes: Number(e.target.value) })}
              />
            </Field>
          </div>
          <Field label="Catatan tugas" htmlFor="note">
            <Textarea id="note" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} placeholder="Detail tugas atau bahan yang perlu disiapkan…" />
          </Field>
          <label className="flex cursor-pointer items-center gap-2 text-sm text-ink/80">
            <input
              type="checkbox"
              checked={form.reminder}
              onChange={(e) => setForm({ ...form, reminder: e.target.checked })}
              className="h-4 w-4 rounded border-line text-purple focus:ring-purple/40"
            />
            <Bell className="h-3.5 w-3.5 text-purple" aria-hidden /> Tandai sebagai pengingat
          </label>
          <p className="text-[0.68rem] leading-relaxed text-ink/55">
            Pengingat ditampilkan di dashboard aplikasi. Notifikasi push ke perangkat memerlukan izin browser dan konfigurasi layanan
            notifikasi tambahan yang belum disediakan pada versi ini.
          </p>
        </div>
      </Modal>
    </div>
  );
}
