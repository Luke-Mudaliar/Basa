import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { Send, CheckCircle2 } from "lucide-react";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const GROUPS = [
  { v: "family", l: "Family" },
  { v: "team", l: "Corporate Team" },
  { v: "training", l: "Training Group" },
  { v: "individual", l: "Individual" },
  { v: "other", l: "Other" },
];

const PROGRAMS = [
  { v: "retreat", l: "Retreat" },
  { v: "training", l: "Training / Workshop" },
  { v: "workshop", l: "Conference" },
  { v: "family", l: "Family Gathering" },
  { v: "other", l: "Other" },
];

const initial = {
  name: "",
  email: "",
  phone: "",
  group_type: "team",
  participants: 10,
  check_in: "",
  check_out: "",
  program_type: "retreat",
  requirements: "",
  food_preferences: "",
  notes: "",
};

export default function BookingForm() {
  const [form, setForm] = useState(initial);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const update = (k) => (e) =>
    setForm((p) => ({
      ...p,
      [k]: k === "participants" ? Number(e.target.value || 0) : e.target.value,
    }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.check_in || !form.check_out) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (new Date(form.check_out) <= new Date(form.check_in)) {
      toast.error("Check-out must be after check-in.");
      return;
    }
    setSubmitting(true);
    try {
      await axios.post(`${API}/bookings`, form);
      setDone(true);
      toast.success("Inquiry received. We'll be in touch shortly.");
      setForm(initial);
    } catch (err) {
      const msg = err?.response?.data?.detail || "Could not submit. Please try again.";
      toast.error(typeof msg === "string" ? msg : "Submission failed.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="booking"
      data-testid="booking-section"
      className="relative py-24 md:py-32 bg-basa-bg2"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-5"
        >
          <p className="basa-overline mb-5">Booking Inquiry</p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-basa-text leading-[1.05] tracking-tight font-medium">
            Plan your stay
            <br />
            <span className="italic">at BASA.</span>
          </h2>
          <p className="mt-6 text-base md:text-lg text-basa-text2 leading-relaxed">
            Tell us about your group, your dates and what you need — including any food
            preferences for your stay. Our team will reach out within one business day to
            confirm availability and details.
          </p>

          <div className="mt-10 space-y-4 text-basa-text2">
            <p className="flex gap-3">
              <span className="basa-overline text-basa-accent w-24 shrink-0">Capacity</span>
              Up to 40 residential guests
            </p>
            <p className="flex gap-3">
              <span className="basa-overline text-basa-accent w-24 shrink-0">Spaces</span>
              Conference hall, retreat hall, dining
            </p>
            <p className="flex gap-3">
              <span className="basa-overline text-basa-accent w-24 shrink-0">Comfort</span>
              Fully centralised air conditioning
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="lg:col-span-7"
        >
          {done ? (
            <div
              data-testid="booking-success"
              className="bg-basa-bg p-10 md:p-14 border border-basa-border flex flex-col items-start gap-5"
            >
              <CheckCircle2 size={48} className="text-basa-accent" strokeWidth={1.5} />
              <h3 className="font-display text-3xl md:text-4xl text-basa-text leading-tight">
                Thank you — your inquiry has reached us.
              </h3>
              <p className="text-base md:text-lg text-basa-text2 max-w-lg">
                We&apos;ve received your request and our team will get back to you within
                one business day. We look forward to hosting you at BASA.
              </p>
              <button
                data-testid="booking-new-inquiry"
                onClick={() => setDone(false)}
                className="mt-2 border border-basa-accent text-basa-accent px-6 py-3 hover:bg-basa-accent hover:text-basa-bg transition-colors text-sm font-semibold tracking-wide"
              >
                Submit another inquiry
              </button>
            </div>
          ) : (
            <form
              data-testid="booking-form"
              onSubmit={submit}
              noValidate
              className="bg-basa-bg p-8 md:p-12 border border-basa-border"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                <div className="md:col-span-1">
                  <label className="basa-label" htmlFor="name">Full Name *</label>
                  <input
                    id="name"
                    data-testid="input-name"
                    className="basa-input"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="basa-label" htmlFor="email">Email *</label>
                  <input
                    id="email"
                    data-testid="input-email"
                    type="email"
                    className="basa-input"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@example.com"
                    required
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="basa-label" htmlFor="phone">Phone *</label>
                  <input
                    id="phone"
                    data-testid="input-phone"
                    className="basa-input"
                    value={form.phone}
                    onChange={update("phone")}
                    placeholder="+91 ..."
                    required
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="basa-label" htmlFor="participants">Participants *</label>
                  <input
                    id="participants"
                    data-testid="input-participants"
                    type="number"
                    min="1"
                    max="200"
                    className="basa-input"
                    value={form.participants}
                    onChange={update("participants")}
                    required
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="basa-label" htmlFor="group_type">Group Type</label>
                  <select
                    id="group_type"
                    data-testid="input-group-type"
                    className="basa-input"
                    value={form.group_type}
                    onChange={update("group_type")}
                  >
                    {GROUPS.map((g) => (
                      <option key={g.v} value={g.v}>{g.l}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-1">
                  <label className="basa-label" htmlFor="program_type">Program Type</label>
                  <select
                    id="program_type"
                    data-testid="input-program-type"
                    className="basa-input"
                    value={form.program_type}
                    onChange={update("program_type")}
                  >
                    {PROGRAMS.map((g) => (
                      <option key={g.v} value={g.v}>{g.l}</option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-1">
                  <label className="basa-label" htmlFor="check_in">Check-in *</label>
                  <input
                    id="check_in"
                    data-testid="input-check-in"
                    type="date"
                    className="basa-input"
                    value={form.check_in}
                    onChange={update("check_in")}
                    required
                  />
                </div>
                <div className="md:col-span-1">
                  <label className="basa-label" htmlFor="check_out">Check-out *</label>
                  <input
                    id="check_out"
                    data-testid="input-check-out"
                    type="date"
                    className="basa-input"
                    value={form.check_out}
                    onChange={update("check_out")}
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="basa-label" htmlFor="requirements">Requirements</label>
                  <textarea
                    id="requirements"
                    data-testid="input-requirements"
                    className="basa-input min-h-[90px] resize-y"
                    rows={3}
                    value={form.requirements}
                    onChange={update("requirements")}
                    placeholder="Conference setup, AV needs, breakout rooms, transport…"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="basa-label" htmlFor="food_preferences">Food Preferences</label>
                  <textarea
                    id="food_preferences"
                    data-testid="input-food"
                    className="basa-input min-h-[90px] resize-y"
                    rows={3}
                    value={form.food_preferences}
                    onChange={update("food_preferences")}
                    placeholder="Veg / non-veg, dietary restrictions, special meal items…"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="basa-label" htmlFor="notes">Additional Notes</label>
                  <textarea
                    id="notes"
                    data-testid="input-notes"
                    className="basa-input min-h-[70px] resize-y"
                    rows={2}
                    value={form.notes}
                    onChange={update("notes")}
                    placeholder="Anything else we should know"
                  />
                </div>
              </div>

              <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <p className="text-sm text-basa-muted">
                  We&apos;ll respond within 1 business day.
                </p>
                <button
                  data-testid="booking-submit"
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 bg-basa-accent text-basa-bg px-8 py-4 hover:bg-basa-accentHover transition-colors disabled:opacity-60 text-base font-semibold tracking-wide"
                >
                  {submitting ? "Sending…" : "Send Inquiry"}
                  <Send size={18} strokeWidth={1.6} />
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
