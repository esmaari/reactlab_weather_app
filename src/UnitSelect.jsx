const UnitSelect = ({onChange, value, disabled}) => {
    return (
    <>
    <div className="w-full py-3 flex justify-center">
      <select
        name="unitselect"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        className="px-3 py-2 border rounded-md bg-blue-300 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-300  text-blue-950"
      >
        <option value="metric">°C, km/h</option>
        <option value="imperial">°F, mph</option>
      </select>
    </div>
    </>
    );
}

export default UnitSelect;