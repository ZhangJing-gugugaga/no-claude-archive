import * as Select from '@radix-ui/react-select'
import { Check, ChevronDown, ChevronUp } from 'lucide-react'
import { BASE_LICENSES } from '../vendor/mit-minus/companies.js'

export default function BasePicker({ base, onChange }: { base: string; onChange: (base: string) => void }) {
  return (
    <div className="base-picker">
      <label htmlFor="license-base">底本</label>
      <Select.Root value={base} onValueChange={onChange}>
        <Select.Trigger id="license-base">
          <Select.Value />
          <Select.Icon asChild><ChevronDown size={16} /></Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content className="base-menu" position="popper" align="start" sideOffset={6} collisionPadding={10}>
            <Select.ScrollUpButton><ChevronUp size={15} /></Select.ScrollUpButton>
            <Select.Viewport>
              {BASE_LICENSES.map(b => (
                <Select.Item value={b.id} key={b.id}>
                  <Select.ItemText>{b.label}</Select.ItemText>
                  <Select.ItemIndicator><Check size={16} /></Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.Viewport>
            <Select.ScrollDownButton><ChevronDown size={15} /></Select.ScrollDownButton>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    </div>
  )
}
