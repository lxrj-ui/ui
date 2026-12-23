"use client";

import { useState } from "react";
import { InputSave } from "@/components/ui/input-save";

export function InputSaveDemo() {
  const [savedValue, setSavedValue] = useState("18292");
  const [value, setValue] = useState("18292");
  const [saving, setSaving] = useState(false);
  const [flash, setFlash] = useState(false);
  const dirty = value !== savedValue;

  function save() {
    if (!dirty || saving) return;
    setSaving(true);
    window.setTimeout(() => {
      setSavedValue(value);
      setSaving(false);
      setFlash(true);
      window.setTimeout(() => setFlash(false), 1200);
    }, 450);
  }

  return (
    <div className="max-w-xs">
      <InputSave
        aria-label="Port"
        value={value}
        onChange={setValue}
        dirty={dirty}
        saving={saving}
        saved={flash}
        onSave={save}
        onClear={() => setValue(savedValue)}
      />
    </div>
  );
}
