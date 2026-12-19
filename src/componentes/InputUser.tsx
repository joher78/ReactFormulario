import React from 'react';

interface Props {
  name : string,
  value: string,
  label: string,
  id: string,
  onChange: (e)=>void
}

const InputUser = ({name, value, label, id, onChange}: Props) => {
  return (
    <div>
      <label for={name} className="form-label"> {label} </label>
      <input className="form-control" type="text" name={name} id={id} value={value} onChange={onChange} />
    </div>
  );
};

export default InputUser;