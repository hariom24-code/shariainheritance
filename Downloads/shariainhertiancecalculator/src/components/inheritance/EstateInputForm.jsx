import React, { useEffect, useState } from 'react';

const inputClass = "w-full px-4 py-3 border rounded-lg text-sm transition-all duration-200 outline-none focus:ring-2 bg-white";
const inputStyle = { borderColor: '#d1d5db', '--tw-ring-color': '#C8956C' };

const formatNumber = (value) => {
  if (value === null || value === undefined || value === '') return '';
  const number = Number(value);
  if (!Number.isFinite(number)) return '';
  return number.toLocaleString('en-US', { maximumFractionDigits: 2 });
};

const parseNumber = (value) => {
  const normalized = String(value).replace(/,/g, '').trim();
  if (!normalized) return 0;
  const number = Number(normalized);
  return Number.isFinite(number) ? number : 0;
};

const NumberInput = ({ label, value, onChange, showCurrency, min = 0 }) => {
  const [displayValue, setDisplayValue] = useState(formatNumber(value));
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    if (!isFocused) {
      setDisplayValue(formatNumber(value));
    }
  }, [isFocused, value]);

  return (
  <div>
    <label className="block text-xs font-semibold mb-1.5 uppercase tracking-wider" style={{ color: '#1A3A3D' }}>
      {label}
    </label>
    <div className="relative">
      {showCurrency &&
    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold" style={{ color: '#C8956C' }}>
          AED
        </span>
    }
      <input
        type="text"
        inputMode="decimal"
        value={displayValue}
        onFocus={() => {
          setIsFocused(true);
          setDisplayValue(value === 0 ? '' : String(value));
        }}
        onBlur={() => {
          setIsFocused(false);
          setDisplayValue(formatNumber(value));
        }}
        onChange={(e) => {
          const next = e.target.value;
          setDisplayValue(next);
          onChange(parseNumber(next));
        }}
      className={`${inputClass} ${showCurrency ? 'pl-12' : ''}`}
      style={inputStyle} />
    
    </div>
    </div>
    );
  };


const SectionTitle = ({ children }) =>
<div className="flex items-center gap-3 mb-4">
    <div className="h-px flex-1" style={{ background: 'linear-gradient(to right, #C8956C, transparent)' }} />
    <h3 className="text-xs font-bold uppercase tracking-widest px-2" style={{ color: '#006D77' }}>{children}</h3>
    <div className="h-px flex-1" style={{ background: 'linear-gradient(to left, #C8956C, transparent)' }} />
  </div>;


export default function EstateInputForm({ form, onChange }) {
  const set = (field) => (val) => onChange({ ...form, [field]: val });

  return (
    <div className="space-y-8">
      {/* Gender of Deceased */}
      <div>
        <SectionTitle>Deceased</SectionTitle>
        <div>
          <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: '#1A3A3D' }}>
           Gender of Deceased
          </label>
          <div className="grid grid-cols-2 gap-3">
            {['male', 'female'].map((g) =>
            <button
              key={g}
              type="button"
              onClick={() => set('deceasedGender')(g)}
              className="py-3 rounded-lg text-sm font-semibold border-2 transition-all duration-200"
              style={{
                borderColor: form.deceasedGender === g ? '#C8956C' : '#83C5BE',
                background: form.deceasedGender === g ? '#006D77' : 'white',
                color: form.deceasedGender === g ? '#C8956C' : '#6b7280',
                boxShadow: form.deceasedGender === g ? '0 2px 12px rgba(201,168,76,0.25)' : 'none'
              }}>
              
                {g === 'male' ? '♂ Male' : '♀ Female'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Estate Values */}
      <div>
        <SectionTitle>Estate Values</SectionTitle>
        <div className="space-y-4">
          <NumberInput label="Total Estate Value (AED)" value={form.grossEstate} onChange={set('grossEstate')} showCurrency />
          <NumberInput label="Outstanding Debts (AED)" value={form.debts} onChange={set('debts')} showCurrency />
          <NumberInput label="Funeral Expenses (AED)" value={form.funeralExpenses} onChange={set('funeralExpenses')} showCurrency />
        </div>
        {/* Net Estate Preview */}
        {form.grossEstate > 0 &&
        <div className="mt-4 p-3 rounded-lg border" style={{ background: '#E0F2F1', borderColor: '#83C5BE' }}>
            <div className="flex justify-between items-center">
              <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: '#1A3A3D' }}>Net Estate</span>
              <span className="text-base font-bold" style={{ color: '#1A3A3D' }}>
                <span className="inline-flex items-center gap-1">
                  <span className="text-xs font-bold" style={{ color: '#C8956C' }}>AED</span>
                  {Math.max(0, form.grossEstate - form.debts - form.funeralExpenses).toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </span>
              </span>
            </div>
          </div>
        }
      </div>

      {/* Spouse */}
      <div>
        <SectionTitle>Spouse</SectionTitle>
        <div className="space-y-4">
          {form.deceasedGender === 'female' ?
          <div>
              <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: '#4A4A4A' }}>Husband</label>
              <div className="grid grid-cols-2 gap-3">
                {[false, true].map((v) =>
              <button key={String(v)} type="button" onClick={() => set('hasHusband')(v)}
              className="py-2.5 rounded-lg text-sm font-semibold border-2 transition-all duration-200"
              style={{
                borderColor: form.hasHusband === v ? '#C8956C' : '#83C5BE',
                background: form.hasHusband === v ? '#006D77' : 'white',
                color: form.hasHusband === v ? '#C8956C' : '#6b7280'
              }}>
                    {v ? 'Yes' : 'No'}
                  </button>
              )}
              </div>
            </div> :

          <NumberInput label="Number of Wives" value={form.numWives} onChange={set('numWives')} min={0} />
          }
        </div>
      </div>

      {/* Children */}
      <div>
        <SectionTitle>Children</SectionTitle>
        <div className="grid grid-cols-2 gap-4">
          <NumberInput label="Sons" value={form.numSons} onChange={set('numSons')} min={0} />
          <NumberInput label="Daughters" value={form.numDaughters} onChange={set('numDaughters')} min={0} />
        </div>
      </div>

      {/* Parents */}
      <div>
        <SectionTitle>Parents</SectionTitle>
        <div className="grid grid-cols-2 gap-4">
          {[
          { field: 'hasFather', label: 'Father' },
          { field: 'hasMother', label: 'Mother' }].
          map(({ field, label }) =>
          <div key={field}>
              <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: '#1A3A3D' }}>{label}</label>
              <div className="grid grid-cols-2 gap-2">
               {[false, true].map((v) =>
              <button key={String(v)} type="button" onClick={() => set(field)(v)}
              className="py-2.5 rounded-lg text-sm font-semibold border-2 transition-all duration-200"
              style={{
               borderColor: form[field] === v ? '#C8956C' : '#83C5BE',
                background: form[field] === v ? '#006D77' : 'white',
                color: form[field] === v ? '#C8956C' : '#006D77'
              }}>
                    {v ? 'Yes' : 'No'}
                  </button>
              )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Grandparents */}
      <div>
        <SectionTitle>Grandparents</SectionTitle>
        <div className="grid grid-cols-2 gap-4">
          {[
          { field: 'hasPaternalGrandfather', label: 'Paternal Grandfather' },
          { field: 'hasMaternalGrandmother', label: 'Maternal Grandmother' }].
          map(({ field, label }) =>
          <div key={field}>
              <label className="block text-xs font-semibold mb-2 uppercase tracking-wider" style={{ color: '#1A3A3D' }}>{label}</label>
              <div className="grid grid-cols-2 gap-2">
                {[false, true].map((v) =>
              <button key={String(v)} type="button" onClick={() => set(field)(v)}
              className="py-2.5 rounded-lg text-sm font-semibold border-2 transition-all duration-200"
              style={{
                borderColor: form[field] === v ? '#C8956C' : '#83C5BE',
                background: form[field] === v ? '#006D77' : 'white',
                color: form[field] === v ? '#C8956C' : '#006D77'
              }}>
                    {v ? 'Yes' : 'No'}
                  </button>
              )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Siblings */}
      <div>
        <SectionTitle>Siblings</SectionTitle>
        <div className="grid grid-cols-2 gap-4">
          <NumberInput label="Full Brothers" value={form.numFullBrothers} onChange={set('numFullBrothers')} min={0} />
          <NumberInput label="Full Sisters" value={form.numFullSisters} onChange={set('numFullSisters')} min={0} />
        </div>
      </div>
    </div>);

}