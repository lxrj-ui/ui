import { Badge } from "@/components/ui/badge";
import { CopyPageButton } from "@/components/copy-page-button";
import { Pagination } from "@/components/pagination";
import { InputSaveDemo } from "./demo";

export const metadata = { title: "InputSave — LXRJ-UI" };

export default function InputSavePage() {
  return (
    <div>
      <div className="flex items-start justify-between gap-4 mb-3">
        <Badge className="mt-1">Form</Badge>
        <CopyPageButton text="InputSave — LXRJ-UI" />
      </div>
      <h1 className="text-4xl font-bold tracking-tight mb-2" style={{ fontFamily: "var(--font-brand)", color: "var(--color-foreground)" }}>InputSave</h1>
      <p className="text-sm mb-8" style={{ color: "var(--color-muted-foreground)" }}>
        Input with inline cancel (X) and save (✓) buttons — appear when dirty, spinner while saving, positive flash when saved.
      </p>

      <h2 className="text-base font-semibold mb-3">Try it — edit the value</h2>
      <div className="max-w-sm mb-10">
        <InputSaveDemo />
      </div>

      <h2 className="text-base font-semibold mb-3">Code</h2>
      <pre className="rounded-md border p-4 text-xs overflow-x-auto font-mono leading-6" style={{ backgroundColor: "var(--color-card)", borderColor: "var(--color-border)", fontFamily: "var(--font-mono)" }}>
{`import { InputSave } from "@/components/ui/input-save"

const [savedValue, setSavedValue] = useState("18292")
const [value, setValue] = useState("18292")
const [saving, setSaving] = useState(false)
const [flash, setFlash] = useState(false)

<InputSave
  aria-label="Port"
  value={value}
  onChange={setValue}
  dirty={value !== savedValue}
  saving={saving}
  saved={flash}
  canSave={true}
  onSave={() => { /* async save → setSaving(true/false) + setFlash(true) */ }}
  onClear={() => setValue(savedValue)}
/>`}
      </pre>

      <Pagination prev={{ href: "/docs/components/form/input", label: "Input" }} next={{ href: "/docs/components/form/textarea", label: "Textarea" }} />
    </div>
  );
}
