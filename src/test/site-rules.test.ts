import { describe, expect, it } from 'vitest';
import { contact, products } from '@/data/site';
import { prepareQuote, validateQuote } from '@/lib/quote-request';
function validQuote() {
  const data = new FormData();
  for (const [key, value] of Object.entries({name:'Sampath',phone:'0706202320',location:'Colombo',customerType:'Home',message:'500 liters per day',consent:'on'})) data.set(key,value);
  return data;
}
describe('Verified site rules', () => {
  it('uses the supplied telephone number', () => {
    expect(contact.phoneDisplay).toBe('070 620 2320');
    expect(contact.phoneHref).toBe('tel:0706202320');
  });
  it('keeps BLUVIA 500 at up to 500 liters per day', () => {
    expect(products.find(p => p.name === 'BLUVIA 500')?.capacity).toBe('Up to 500 Liters per Day');
  });
  it('does not create model names for other capacity categories', () => {
    expect(products.filter(p => p.name !== 'BLUVIA 500').every(p => p.badge === 'Capacity option' && !p.name.includes('BLUVIA'))).toBe(true);
  });
  it.each(['name','phone','location','customerType','message'])('requires %s before preparing a quote', (key) => {
    const data = validQuote(); data.delete(key);
    expect(validateQuote(data)[key]).toBeTruthy(); expect(prepareQuote(data)).toBeNull();
  });
  it('requires consent', () => {
    const data=validQuote();data.delete('consent');expect(prepareQuote(data)).toBeNull();
  });
  it('allows optional email and capacity and prepares only a WhatsApp link', () => {
    const url=prepareQuote(validQuote()); expect(url).not.toBeNull();
    if (!url) return;
    expect(new URL(url).pathname).toBe('/94706202320');
    expect(new URL(url).searchParams.get('text')).toContain('Requirements: 500 liters per day');
  });
  it('rejects invalid optional email', () => {
    const data=validQuote();data.set('email','invalid');expect(validateQuote(data)['email']).toBeTruthy();
  });
});
