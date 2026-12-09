import { useState } from 'react';
import type { FormEvent } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateDoctorWorkingHours } from '../../lib/api';
import type { WorkingHoursBlockInput } from '../../lib/api';
import type { AdminDoctor } from '../../lib/types';
import { formatWeekday } from '../../lib/format';
import { es } from '../../i18n/es';
import { Button } from '../../components/Button';

interface WorkingHoursEditorProps {
  doctor: AdminDoctor;
  onClose: () => void;
}

/** Monday first, Sunday last (Prisma weekday 0 = Sunday). */
const WEEKDAY_ORDER = [1, 2, 3, 4, 5, 6, 0];

function validateBlocks(blocks: WorkingHoursBlockInput[]): string | null {
  if (blocks.some((block) => !block.startTime || !block.endTime)) {
    return es.admin.hoursIncomplete;
  }
  if (blocks.some((block) => block.startTime >= block.endTime)) {
    return es.admin.hoursInvalidRange;
  }
  const overlaps = blocks.some((a, i) =>
    blocks.some(
      (b, j) =>
        i !== j &&
        a.weekday === b.weekday &&
        a.startTime < b.endTime &&
        b.startTime < a.endTime,
    ),
  );
  return overlaps ? es.admin.hoursOverlap : null;
}

const inputClass = 'input py-2 text-sm';

export function WorkingHoursEditor({ doctor, onClose }: WorkingHoursEditorProps) {
  const queryClient = useQueryClient();
  const [blocks, setBlocks] = useState<WorkingHoursBlockInput[]>(() =>
    doctor.workingHours.map((block) => ({
      weekday: block.weekday,
      startTime: block.startTime,
      endTime: block.endTime,
    })),
  );

  const validationError = validateBlocks(blocks);

  const save = useMutation({
    mutationFn: () => updateDoctorWorkingHours(doctor.id, blocks),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin', 'doctors'] });
      onClose();
    },
  });

  const updateBlock = (index: number, patch: Partial<WorkingHoursBlockInput>) => {
    setBlocks((current) =>
      current.map((block, i) => (i === index ? { ...block, ...patch } : block)),
    );
  };

  const addBlock = () => {
    setBlocks((current) => [
      ...current,
      { weekday: 1, startTime: '08:00', endTime: '12:00' },
    ]);
  };

  const removeBlock = (index: number) => {
    setBlocks((current) => current.filter((_, i) => i !== index));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (validationError || save.isPending) return;
    save.mutate();
  };

  return (
    <form className="mt-4 space-y-3" onSubmit={handleSubmit} noValidate>
      {blocks.length === 0 && (
        <p className="text-sm text-muted-foreground">{es.admin.hoursEmpty}</p>
      )}

      {blocks.map((block, index) => (
        <div
          key={index}
          className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_auto] items-end gap-2"
        >
          <label className="text-xs text-muted-foreground">
            {es.admin.hoursDay}
            <select
              className={`${inputClass} mt-1`}
              value={block.weekday}
              onChange={(event) =>
                updateBlock(index, { weekday: Number(event.target.value) })
              }
            >
              {WEEKDAY_ORDER.map((weekday) => (
                <option key={weekday} value={weekday}>
                  {formatWeekday(weekday)}
                </option>
              ))}
            </select>
          </label>
          <label className="text-xs text-muted-foreground">
            {es.admin.hoursFrom}
            <input
              type="time"
              className={`${inputClass} mt-1`}
              value={block.startTime}
              onChange={(event) => updateBlock(index, { startTime: event.target.value })}
            />
          </label>
          <label className="text-xs text-muted-foreground">
            {es.admin.hoursTo}
            <input
              type="time"
              className={`${inputClass} mt-1`}
              value={block.endTime}
              onChange={(event) => updateBlock(index, { endTime: event.target.value })}
            />
          </label>
          <Button
            variant="ghost"
            size="md"
            className="px-2"
            onClick={() => removeBlock(index)}
          >
            {es.admin.removeBlock}
          </Button>
        </div>
      ))}

      <Button variant="secondary" onClick={addBlock}>
        {es.admin.addBlock}
      </Button>

      {validationError && (
        <p role="alert" className="text-sm text-destructive">
          {validationError}
        </p>
      )}
      {save.isError && (
        <p role="alert" className="text-sm text-destructive">
          {es.admin.hoursSaveError}
        </p>
      )}

      <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
        <Button variant="ghost" onClick={onClose} disabled={save.isPending}>
          {es.common.cancel}
        </Button>
        <Button
          type="submit"
          disabled={!!validationError || save.isPending}
        >
          {save.isPending ? es.admin.savingHours : es.admin.saveHours}
        </Button>
      </div>
    </form>
  );
}
