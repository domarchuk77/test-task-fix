import { useState } from 'react';

const MENU_HEIGHT = 160;

export default function Dropdown({ options, value, onChange }) {
  const [open, setOpen] = useState(false);
  const [up, setUp] = useState(false);

  const toggle = (e) => {
    const spaceBelow = window.innerHeight - e.currentTarget.getBoundingClientRect().bottom;
    if (!open) setUp(spaceBelow < MENU_HEIGHT);
    setOpen((o) => !o);
  };

  return (
    <div className={"dropdown"}>
      <button type="button" onClick={toggle}>
        {value} ▾
      </button>
      {open && (
        <ul className={up ? 'dropdown-menu up' : 'dropdown-menu'}>
          {options.map((v) => (
            <li
              key={v}
              onClick={() => {
                onChange(v);
                setOpen(false);
              }}
            >
              {v}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
