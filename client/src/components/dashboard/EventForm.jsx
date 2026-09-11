import React, { useState } from 'react';
import {
  IoArrowBack, IoArrowForward, IoCheckmarkCircleOutline,
  IoImageOutline, IoTrashOutline, IoAdd, IoInformationCircleOutline,
} from 'react-icons/io5';
import Input from '../ui/Input';
import Button from '../ui/Button';

const CATEGORIES = ['Music', 'Sports', 'Tech', 'Business', 'Arts', 'Food', 'Other'];
const steps = ['Details', 'Tickets', 'Preview'];
const emptyTicket = () => ({ name: '', price: '', quantity: '', description: '' });

const defaultData = {
  title: '', description: '', category: 'Music', venue: '', address: '', city: '',
  startDate: '', endDate: '', maxCapacity: '', isFree: false, bannerImage: '',
  ticketTypes: [{ name: 'General Admission', price: '', quantity: '', description: '' }]
};

const EventForm = ({ initialData, onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({ ...defaultData, ...initialData });
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState({});
  const [publish, setPublish] = useState(true);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((current) => ({ ...current, [name]: type === 'checkbox' ? checked : value }));
    setErrors((current) => ({ ...current, [name]: '' }));
  };

  const handleTicketTypeChange = (index, field, value) => {
    setFormData((current) => ({
      ...current,
      ticketTypes: current.ticketTypes.map((ticket, i) => i === index ? { ...ticket, [field]: value } : ticket)
    }));
  };

  const validateStep = () => {
    const nextErrors = {};
    if (step === 0) {
      if (!formData.title.trim()) nextErrors.title = 'Give your event a name.';
      if (!formData.description.trim()) nextErrors.description = 'Add a short description.';
      if (!formData.venue.trim()) nextErrors.venue = 'Add a venue.';
      if (!formData.city.trim()) nextErrors.city = 'Add a city.';
      if (!formData.address.trim()) nextErrors.address = 'Add the event address.';
      if (!formData.startDate) nextErrors.startDate = 'Choose a start date.';
      if (!formData.endDate) nextErrors.endDate = 'Choose an end date.';
      if (formData.startDate && formData.endDate && new Date(formData.endDate) <= new Date(formData.startDate))
        nextErrors.endDate = 'End time must be after the start time.';
      if (!formData.maxCapacity || Number(formData.maxCapacity) < 1)
        nextErrors.maxCapacity = 'Capacity must be at least 1.';
    }
    if (step === 1 && !formData.isFree) {
      if (!formData.ticketTypes.length) nextErrors.ticketTypes = 'Add at least one ticket type.';
      formData.ticketTypes.forEach((ticket, index) => {
        if (!ticket.name.trim() || ticket.price === '' || Number(ticket.price) < 0 || !ticket.quantity || Number(ticket.quantity) < 1)
          nextErrors[`ticket-${index}`] = 'Add a valid name, price, and quantity.';
      });
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const nextStep = () => { if (validateStep()) setStep((s) => Math.min(s + 1, steps.length - 1)); };

  const submit = () => {
    if (!validateStep()) return;
    onSubmit({
      ...formData,
      status: publish ? 'PUBLISHED' : 'DRAFT',
      maxCapacity: Number(formData.maxCapacity),
      ticketTypes: formData.isFree
        ? []
        : formData.ticketTypes.map((t) => ({ ...t, price: Number(t.price), quantity: Number(t.quantity) }))
    });
  };

  return (
    <form onSubmit={(e) => e.preventDefault()} className="bg-white rounded-3xl border border-ink/8 shadow-premium overflow-hidden animate-fade-in-up">

      {/* Step indicator */}
      <div className="px-6 sm:px-10 pt-8 pb-6 border-b border-ink/8">
        <div className="flex items-center gap-2">
          {steps.map((label, index) => (
            <div key={label} className="flex items-center gap-2 flex-1">
              <button
                type="button"
                onClick={() => index < step && setStep(index)}
                className={`h-10 w-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 transition-all duration-300 ${
                  index < step
                    ? 'bg-mint-500 text-white cursor-pointer'
                    : index === step
                    ? 'bg-coral-500 text-white shadow-glow-coral'
                    : 'bg-cream text-slate-400'
                }`}
              >
                {index < step ? <IoCheckmarkCircleOutline className="w-5 h-5" /> : index + 1}
              </button>
              <span className={`hidden sm:block text-sm font-semibold transition-colors ${index === step ? 'text-ink' : 'text-slate-400'}`}>
                {label}
              </span>
              {index < steps.length - 1 && (
                <div className={`h-0.5 flex-1 rounded-full transition-all duration-500 ${index < step ? 'bg-mint-400' : 'bg-ink/10'}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form content */}
      <div className="p-6 sm:p-10 space-y-8 animate-fade-in">

        {/* Step 0: Details */}
        {step === 0 && (
          <>
            <div>
              <p className="eyebrow text-coral-600 mb-2">Set the scene</p>
              <h2 className="display-font text-2xl font-bold text-ink">Tell people what they're walking into.</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <Input
                  label="Event title"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  error={errors.title}
                  required
                  placeholder="e.g. Nairobi After Dark"
                />
              </div>
              <div className="md:col-span-2">
                <Input
                  label="Description"
                  name="description"
                  type="textarea"
                  rows="5"
                  value={formData.description}
                  onChange={handleChange}
                  error={errors.description}
                  required
                  placeholder="What should guests know?"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-bold text-ink mb-2">Category</label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFormData(f => ({ ...f, category: cat }))}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 ${
                        formData.category === cat
                          ? 'bg-coral-500 text-white shadow-sm'
                          : 'bg-cream text-slate-500 hover:bg-ink/10 hover:text-ink border border-ink/12'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <Input
                label="Banner image URL"
                name="bannerImage"
                value={formData.bannerImage}
                onChange={handleChange}
                placeholder="https://..."
                iconLeft={<IoImageOutline />}
              />

              {formData.bannerImage && (
                <div className="md:col-span-2">
                  <img
                    src={formData.bannerImage}
                    alt="Banner preview"
                    className="w-full h-40 object-cover rounded-2xl border border-ink/10"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>
              )}

              <Input label="Venue name" name="venue" value={formData.venue} onChange={handleChange} error={errors.venue} required />
              <Input label="City" name="city" value={formData.city} onChange={handleChange} error={errors.city} required />
              <div className="md:col-span-2">
                <Input label="Address" name="address" value={formData.address} onChange={handleChange} error={errors.address} required />
              </div>
              <Input label="Starts" name="startDate" type="datetime-local" value={formData.startDate} onChange={handleChange} error={errors.startDate} required />
              <Input label="Ends" name="endDate" type="datetime-local" value={formData.endDate} onChange={handleChange} error={errors.endDate} required />
              <Input label="Maximum capacity" name="maxCapacity" type="number" min="1" value={formData.maxCapacity} onChange={handleChange} error={errors.maxCapacity} required />

              <div className="flex items-center gap-3">
                <div className="relative">
                  <input
                    type="checkbox"
                    id="isFree"
                    name="isFree"
                    checked={formData.isFree}
                    onChange={handleChange}
                    className="sr-only peer"
                  />
                  <label htmlFor="isFree" className="flex items-center gap-3 cursor-pointer">
                    <div className="w-10 h-6 bg-slate-200 peer-checked:bg-coral-500 rounded-full transition-colors relative">
                      <div className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${formData.isFree ? 'translate-x-4' : ''}`} />
                    </div>
                    <span className="text-sm font-semibold text-ink">This is a free event</span>
                  </label>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Step 1: Tickets */}
        {step === 1 && (
          <>
            <div>
              <p className="eyebrow text-mint-700 mb-2">Make it bookable</p>
              <h2 className="display-font text-2xl font-bold text-ink">Set your ticket types and capacity.</h2>
            </div>

            {formData.isFree ? (
              <div className="flex items-start gap-3 rounded-2xl bg-mint-50 border border-mint-200 p-5">
                <IoInformationCircleOutline className="w-5 h-5 text-mint-700 flex-shrink-0 mt-0.5" />
                <p className="text-mint-700 text-sm font-medium">This is a free event. Guests will RSVP without a payment step.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {formData.ticketTypes.map((ticket, index) => (
                  <div key={index} className="relative rounded-2xl border border-ink/10 bg-cream/50 p-5 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="md:col-span-2 flex items-center justify-between">
                      <span className="text-sm font-bold text-ink">Ticket type {index + 1}</span>
                      {formData.ticketTypes.length > 1 && (
                        <button
                          type="button"
                          aria-label="Remove ticket type"
                          onClick={() => setFormData((c) => ({ ...c, ticketTypes: c.ticketTypes.filter((_, i) => i !== index) }))}
                          className="text-slate-400 hover:text-coral-600 transition-colors p-1"
                        >
                          <IoTrashOutline className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <Input label="Ticket name" value={ticket.name} onChange={(e) => handleTicketTypeChange(index, 'name', e.target.value)} placeholder="e.g. VIP, Early Bird" />
                    <Input label="Price (KES)" type="number" min="0" value={ticket.price} onChange={(e) => handleTicketTypeChange(index, 'price', e.target.value)} />
                    <Input label="Quantity available" type="number" min="1" value={ticket.quantity} onChange={(e) => handleTicketTypeChange(index, 'quantity', e.target.value)} />
                    <Input label="Short description (optional)" value={ticket.description} onChange={(e) => handleTicketTypeChange(index, 'description', e.target.value)} />
                    {errors[`ticket-${index}`] && (
                      <p className="md:col-span-2 text-sm text-coral-600 font-medium">{errors[`ticket-${index}`]}</p>
                    )}
                  </div>
                ))}
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setFormData((c) => ({ ...c, ticketTypes: [...c.ticketTypes, emptyTicket()] }))}
                >
                  <IoAdd className="mr-1" /> Add ticket type
                </Button>
                {errors.ticketTypes && <p className="text-sm text-coral-600">{errors.ticketTypes}</p>}
              </div>
            )}
          </>
        )}

        {/* Step 2: Preview */}
        {step === 2 && (
          <>
            <div>
              <p className="eyebrow text-coral-600 mb-2">One last look</p>
              <h2 className="display-font text-2xl font-bold text-ink">Preview before you put it out there.</h2>
            </div>

            <div className="rounded-2xl overflow-hidden border border-ink/10 shadow-card">
              <div className="h-52 bg-ink flex items-center justify-center overflow-hidden relative">
                {formData.bannerImage ? (
                  <img src={formData.bannerImage} alt="Event preview" className="h-full w-full object-cover" />
                ) : (
                  <span className="display-font text-5xl font-bold text-coral-300">{formData.title.charAt(0) || '?'}</span>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
              </div>
              <div className="p-6 bg-white">
                <span className="eyebrow text-coral-600">{formData.category}</span>
                <h3 className="display-font text-3xl font-bold text-ink mt-2">{formData.title || 'Untitled event'}</h3>
                <p className="text-slate-500 mt-3 line-clamp-3">{formData.description || 'No description yet.'}</p>
                <div className="mt-6 grid grid-cols-2 gap-4 text-sm border-t border-ink/8 pt-4">
                  <div>
                    <span className="block text-slate-400 text-xs uppercase font-bold tracking-wider mb-1">Where</span>
                    <strong className="text-ink">{formData.venue || 'TBD'}{formData.city ? `, ${formData.city}` : ''}</strong>
                  </div>
                  <div>
                    <span className="block text-slate-400 text-xs uppercase font-bold tracking-wider mb-1">Capacity</span>
                    <strong className="text-ink">{formData.maxCapacity || '0'} guests</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Publish toggle */}
            <div className="flex items-start gap-4 rounded-2xl border border-ink/10 p-5 bg-cream/50">
              <input
                type="checkbox"
                id="publish"
                checked={publish}
                onChange={(e) => setPublish(e.target.checked)}
                className="mt-1 rounded border-ink/20 text-coral-500 focus:ring-coral-500"
              />
              <label htmlFor="publish" className="cursor-pointer">
                <strong className="block text-ink">Publish this event now</strong>
                <span className="text-sm text-slate-500 mt-0.5 block">Leave unchecked to save it as a draft and finish later.</span>
              </label>
            </div>
          </>
        )}
      </div>

      {/* Footer navigation */}
      <div className="px-6 sm:px-10 py-6 border-t border-ink/8 flex justify-between gap-3">
        <Button
          type="button"
          variant="ghost"
          onClick={() => setStep((s) => Math.max(s - 1, 0))}
          disabled={step === 0}
        >
          <IoArrowBack className="mr-2" /> Back
        </Button>
        {step < steps.length - 1 ? (
          <Button type="button" onClick={nextStep}>
            Continue <IoArrowForward className="ml-2" />
          </Button>
        ) : (
          <Button type="button" onClick={submit} isLoading={isLoading}>
            <IoCheckmarkCircleOutline className="mr-2" />
            {publish ? 'Publish event' : 'Save as draft'}
          </Button>
        )}
      </div>
    </form>
  );
};

export default EventForm;
