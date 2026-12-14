'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { api, readSession, type Admission } from '../../lib';
import { Shell } from '../../components';

const today = new Date().toISOString().slice(0,10);
export default function NewAdmissionPage() {
  const router=useRouter();const [busy,setBusy]=useState(false);const [error,setError]=useState('');
  async function submit(event: FormEvent<HTMLFormElement>) { event.preventDefault();const session=readSession();if(!session){router.replace('/login');return;}setBusy(true);setError('');const form=new FormData(event.currentTarget);const payload=Object.fromEntries([...form.entries()].map(([key,value])=>[key,typeof value==='string'&&value.trim()?value.trim():null]));try{await api<Admission>('/api/v1/admissions',{method:'POST',body:JSON.stringify(payload)},session.accessToken);router.push('/admissions');}catch(e){setError(e instanceof Error?e.message:'Unable to submit application.');}finally{setBusy(false);} }
  return <Shell active="/admissions/new"><div className="page-heading"><div><div className="eyebrow">ADMISSIONS</div><h1>New application</h1><p>Start a student application by entering their details below.</p></div><Link href="/admissions" className="button secondary back-button">← <span>Back to admissions</span></Link></div>
    <form className="form-card" onSubmit={submit}><div className="form-card-heading"><div className="form-icon">＋</div><div><h2>Student application</h2><p>Fields marked with <span className="required">*</span> are required.</p></div></div>
      {error&&<div className="alert error-alert form-alert">{error}</div>}
      <div className="form-section"><div className="section-heading"><span className="section-number">01</span><div><h3>Student details</h3><p>Tell us about the student applying.</p></div></div><div className="form-grid">
        <Field label="First name" name="firstName" required placeholder="e.g. Amara"/><Field label="Middle name" name="middleName" placeholder="Optional"/><Field label="Last name" name="lastName" required placeholder="e.g. Moyo"/>
        <Field label="Date of birth" name="dateOfBirth" type="date" required max={today}/><Select label="Gender" name="gender" options={['Female','Male','Other','Prefer not to say']}/><Field label="Nationality" name="nationality" placeholder="e.g. Zimbabwean"/>
        <Field label="National ID" name="nationalId" placeholder="Optional"/><Field label="Birth certificate number" name="birthCertificateNumber" placeholder="Optional"/><Field label="Previous school" name="previousSchool" placeholder="School name"/>
        <Field label="Residential address" name="residentialAddress" placeholder="Street address" className="span-3"/>
      </div></div>
      <div className="form-section"><div className="section-heading"><span className="section-number">02</span><div><h3>Admission details</h3><p>Set the preferred class and application year.</p></div></div><div className="form-grid">
        <Field label="Class applying for" name="requestedClass" required placeholder="e.g. Form 1"/><Field label="Academic year" name="academicYear" required placeholder="e.g. 2027"/><Field label="Admission date" name="admissionDate" type="date" required defaultValue={today} max={today}/>
      </div></div>
      <div className="form-section"><div className="section-heading"><span className="section-number">03</span><div><h3>Parent or guardian</h3><p>How can we reach the student’s family?</p></div></div><div className="form-grid">
        <Field label="Guardian name" name="guardianName" placeholder="Full name"/><Field label="Guardian phone" name="guardianPhone" type="tel" placeholder="+263 …"/><Field label="Emergency contact" name="emergencyContact" type="tel" placeholder="Name or phone"/>
        <Field label="Medical information" name="medicalInformation" placeholder="Allergies or other relevant information" className="span-3"/>
        <Field label="Additional notes" name="notes" placeholder="Anything else the school should know" className="span-3" textarea/>
      </div></div>
      <div className="form-actions"><Link href="/admissions" className="button secondary">Cancel</Link><button className="button primary" disabled={busy}>{busy?'Submitting…':'Submit application'} <span>→</span></button></div>
    </form><div className="page-footnote">Student information is only visible to authorized school staff.</div>
  </Shell>;
}
function Field({label,name,required,placeholder,type='text',className='',defaultValue,max,textarea}:{label:string;name:string;required?:boolean;placeholder?:string;type?:string;className?:string;defaultValue?:string;max?:string;textarea?:boolean}){return <label className={`form-field ${className}`}><span>{label}{required&&<i className="required"> *</i>}</span>{textarea?<textarea name={name} placeholder={placeholder} rows={3}/>:<input name={name} type={type} placeholder={placeholder} required={required} defaultValue={defaultValue} max={max}/>}</label>}
function Select({label,name,options}:{label:string;name:string;options:string[]}){return <label className="form-field"><span>{label}</span><select name={name} defaultValue=""><option value="">Select {label.toLowerCase()}</option>{options.map(option=><option key={option} value={option.toUpperCase()}>{option}</option>)}</select></label>}
