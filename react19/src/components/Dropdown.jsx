import { DropDownList } from '@progress/kendo-react-dropdowns'
import '@progress/kendo-theme-default/dist/all.css'

function Dropdown({ data = [], label = 'Select an option', value, onChange, ...props }) {
  return (
    <div>
      {label ? <label>{label}</label> : null}
      <DropDownList
        data={data}
        value={value}
        onChange={onChange}
        {...props}
      />
    </div>
  )
}

export default Dropdown
