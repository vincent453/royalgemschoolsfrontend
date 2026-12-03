import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft, FaPlus, FaSave, FaTrash } from "react-icons/fa";
import { getDispositionRatingLabel } from "../utils/dispositionRatings";
import Slidebar from "../components/layout/Slidebar";
import Topbar from "../components/layout/Topbar";

const API = import.meta.env.VITE_API_URL ?? "https://royalgemschoolsbackend.vercel.app";
const SCORE_FIELDS = [
  { key: "hwk", label: "HWK", max: 10 },
  { key: "cf", label: "CF", max: 10 },
  { key: "ca1", label: "CA1", max: 10 },
  { key: "ca2", label: "CA2", max: 10 },
  { key: "exam", label: "Exam", max: 60 },
];

const DEFAULT_AFFECTIVE = [
  "Punctuality",
  "Neatness",
  "Comportment in Class",
  "Organisation",
  "Promptness to Complete Work",
  "Creativity",
  "Relationship with Other Pupils",
];
const DEFAULT_PSYCHOMOTOR = [
  "Handwriting",
  "Games / Sports",
  "Handling of Learning Materials",
  "Public Speaking",
];
const DEFAULT_INCLUSIVE = ["Circle Time", "Reading", "Inclusive Learning Activities"];

const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 transition focus:border-[#f056f0] focus:outline-none";
const sectionClass = "flex flex-col gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6";

const makeSubject = () => ({ name: "", hwk: "0", cf: "0", ca1: "0", ca2: "0", exam: "0" });

const mapRatings = (items, fallbackLabels) =>
  Array.isArray(items) && items.length
    ? items.map((item) => ({
        label: item.label ?? "",
        rating: item.rating == null ? "" : String(item.rating),
      }))
    : fallbackLabels.map((label) => ({ label, rating: "" }));

const getSubjectTotal = (subject) =>
  SCORE_FIELDS.reduce((sum, field) => sum + (Number(subject[field.key]) || 0), 0);

const getGrade = (total) => {
  if (total >= 85) return "A";
  if (total >= 70) return "B";
  if (total >= 60) return "C";
  if (total >= 50) return "D";
  if (total >= 40) return "E";
  return "F";
};

function RatingSection({ title, items, onChange }) {
  return (
    <section className={sectionClass}>
      <h2 className="border-b border-gray-100 pb-3 font-jost text-lg font-bold text-gray-800">{title}</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {items.map((item, index) => (
          <label key={`${item.label}-${index}`} className="flex items-center justify-between gap-4 rounded-xl bg-gray-50 px-3 py-2.5">
            <span className="text-sm text-gray-700">{item.label}</span>
            <select
              aria-label={`${title}: ${item.label}`}
              value={item.rating}
              onChange={(event) => onChange(index, event.target.value)}
              className="w-40 rounded-lg border border-gray-200 bg-white px-2 py-2 text-sm text-gray-700 focus:border-[#f056f0] focus:outline-none"
            >
              <option value="">Not rated</option>
              {[1, 2, 3, 4, 5].map((rating) => (
                <option key={rating} value={rating}>
                  {rating} - {getDispositionRatingLabel(rating)}
                </option>
              ))}
            </select>
          </label>
        ))}
      </div>
    </section>
  );
}

export default function EditResult() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [result, setResult] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [attendance, setAttendance] = useState({
    timesSchoolOpened: "0",
    timesPresent: "0",
    numberOfStudentsInClass: "0",
  });
  const [affective, setAffective] = useState(() => mapRatings([], DEFAULT_AFFECTIVE));
  const [psychomotor, setPsychomotor] = useState(() => mapRatings([], DEFAULT_PSYCHOMOTOR));
  const [inclusive, setInclusive] = useState(() => mapRatings([], DEFAULT_INCLUSIVE));
  const [teacherRemark, setTeacherRemark] = useState("");
  const [headRemark, setHeadRemark] = useState("");
  const [nextTermBegins, setNextTermBegins] = useState("");
  const [fetching, setFetching] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    let active = true;
    const token = localStorage.getItem("token");
    const request = token
      ? fetch(`${API}/api/results/by-id/${encodeURIComponent(id)}`, {
          headers: { Authorization: `Bearer ${token}` },
        })
      : Promise.reject(new Error("Your staff session has expired. Please sign in again."));

    request
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.message ?? "Failed to load result");
        return data;
      })
      .then((data) => {
        if (!active) return;
        setResult(data);
        setSubjects(
          (data.subjects ?? []).map((subject) => ({
            name: subject.name ?? "",
            hwk: String(subject.hwk ?? 0),
            cf: String(subject.cf ?? 0),
            ca1: String(subject.ca1 ?? 0),
            ca2: String(subject.ca2 ?? 0),
            exam: String(subject.exam ?? 0),
          }))
        );
        setAttendance({
          timesSchoolOpened: String(data.timesSchoolOpened ?? 0),
          timesPresent: String(data.timesPresent ?? 0),
          numberOfStudentsInClass: String(data.numberOfStudentsInClass ?? 0),
        });
        setAffective(mapRatings(data.affectiveDispositions, DEFAULT_AFFECTIVE));
        setPsychomotor(mapRatings(data.psychomotorDispositions, DEFAULT_PSYCHOMOTOR));
        setInclusive(mapRatings(data.inclusiveLearningActivities, DEFAULT_INCLUSIVE));
        setTeacherRemark(data.teacherRemark ?? "");
        setHeadRemark(data.headRemark ?? "");
        setNextTermBegins(data.nextTermBegins ?? "");
      })
      .catch((requestError) => {
        if (active) setError(requestError.message);
      })
      .finally(() => {
        if (active) setFetching(false);
      });

    return () => {
      active = false;
    };
  }, [id]);

  const updateSubject = (index, field, value) => {
    setSubjects((current) =>
      current.map((subject, subjectIndex) =>
        subjectIndex === index ? { ...subject, [field]: value } : subject
      )
    );
  };

  const updateRating = (setter, index, value) => {
    setter((current) =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, rating: value } : item
      )
    );
  };

  const grandTotal = subjects.reduce((sum, subject) => sum + getSubjectTotal(subject), 0);
  const average = subjects.length ? grandTotal / subjects.length : 0;
  const studentName = result?.student?.name ??
    `${result?.student?.firstName ?? ""} ${result?.student?.lastName ?? ""}`.trim();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`${API}/api/results/by-id/${encodeURIComponent(id)}`, {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          subjects: subjects.map((subject) => ({
            name: subject.name.trim(),
            ...Object.fromEntries(SCORE_FIELDS.map(({ key }) => [key, Number(subject[key])])),
          })),
          ...Object.fromEntries(
            Object.entries(attendance).map(([field, value]) => [field, Number(value) || 0])
          ),
          affectiveDispositions: affective.map((item) => ({
            label: item.label,
            rating: item.rating === "" ? null : Number(item.rating),
          })),
          psychomotorDispositions: psychomotor.map((item) => ({
            label: item.label,
            rating: item.rating === "" ? null : Number(item.rating),
          })),
          inclusiveLearningActivities: inclusive.map((item) => ({
            label: item.label,
            rating: item.rating === "" ? null : Number(item.rating),
          })),
          teacherRemark,
          headRemark,
          nextTermBegins,
        }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message ?? "Failed to update result");
      setResult(data.result);
      setSuccess(data.message ?? "Result updated successfully.");
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setSaving(false);
    }
  };

  if (fetching) {
    return <div className="flex min-h-screen items-center justify-center bg-[#E6EBEE] text-sm text-gray-500">Loading result…</div>;
  }

  if (!result) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#E6EBEE] px-5">
        <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
          <p className="font-semibold text-red-600">{error || "Result not found."}</p>
          <button type="button" onClick={() => navigate("/admin/results")} className="mt-5 text-sm font-semibold text-[#702b70] hover:underline">
            Back to results
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-[100dvh] flex-col overflow-hidden bg-[#E6EBEE]">
      <div className="sticky top-0 z-50 w-full">
        <Topbar onMenuToggle={() => setSidebarOpen((open) => !open)} />
      </div>
      <div className="flex flex-1 overflow-hidden">
        <div className="-mt-16">
          <Slidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        </div>
        <main className="w-full overflow-y-auto">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 p-4 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <button type="button" onClick={() => navigate("/admin/results")} className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-[#702b70] hover:text-[#f056f0]">
                  <FaArrowLeft aria-hidden="true" /> Back to results
                </button>
                <h1 className="font-jost text-2xl font-bold text-gray-800 sm:text-3xl">Edit Result</h1>
                <p className="mt-1 text-sm text-gray-500">Update scores, attendance, dispositions, and report remarks.</p>
              </div>
              <div className="rounded-xl border border-[#ebe6ef] bg-white px-4 py-3 text-sm shadow-sm">
                <p className="font-semibold text-gray-800">{studentName}</p>
                <p className="mt-1 text-gray-500">
                  {result.student?.classLevel} · {result.term} · {result.session}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <section className={sectionClass}>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 pb-3">
                  <h2 className="font-jost text-lg font-bold text-gray-800">Subjects &amp; scores</h2>
                  <button
                    type="button"
                    onClick={() => setSubjects((current) => [...current, makeSubject()])}
                    className="inline-flex items-center gap-2 rounded-full border border-[#702b70] px-4 py-2 text-sm font-semibold text-[#702b70] transition hover:bg-[#702b70] hover:text-white"
                  >
                    <FaPlus aria-hidden="true" /> Add subject
                  </button>
                </div>
                {subjects.map((subject, index) => (
                  <div key={index} className="rounded-xl border border-gray-100 bg-gray-50 p-4">
                    <div className="mb-4 flex items-center justify-between gap-3">
                      <h3 className="font-semibold text-gray-700">Subject {index + 1}</h3>
                      <button
                        type="button"
                        aria-label={`Remove subject ${index + 1}`}
                        disabled={subjects.length === 1}
                        onClick={() => setSubjects((current) => current.filter((_, itemIndex) => itemIndex !== index))}
                        className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <FaTrash aria-hidden="true" />
                      </button>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      <label className="flex flex-col gap-1 text-xs font-semibold text-gray-500 sm:col-span-2 lg:col-span-1">
                        Subject name
                        <input
                          required
                          value={subject.name}
                          onChange={(event) => updateSubject(index, "name", event.target.value)}
                          className={inputClass}
                        />
                      </label>
                      {SCORE_FIELDS.map(({ key, label, max }) => (
                        <label key={key} className="flex flex-col gap-1 text-xs font-semibold text-gray-500">
                          {label} (0–{max})
                          <input
                            required
                            type="number"
                            min="0"
                            max={max}
                            step="any"
                            value={subject[key]}
                            onChange={(event) => updateSubject(index, key, event.target.value)}
                            className={inputClass}
                          />
                        </label>
                      ))}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-4 text-sm">
                      <span className="text-gray-500">Total: <strong className="text-gray-800">{getSubjectTotal(subject).toFixed(2)}</strong> / 100</span>
                      <span className="text-gray-500">Grade: <strong className="text-[#702b70]">{getGrade(getSubjectTotal(subject))}</strong></span>
                    </div>
                  </div>
                ))}
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-xl bg-[#f7eef8] p-4">
                    <p className="text-xs font-semibold text-[#702b70]">Grand total</p>
                    <p className="mt-1 font-jost text-2xl font-bold text-[#702b70]">{grandTotal.toFixed(2)}</p>
                  </div>
                  <div className="rounded-xl bg-[#eff0ff] p-4">
                    <p className="text-xs font-semibold text-[#525fe1]">Average</p>
                    <p className="mt-1 font-jost text-2xl font-bold text-[#525fe1]">{average.toFixed(2)}</p>
                  </div>
                  <div className="rounded-xl bg-gray-50 p-4">
                    <p className="text-xs font-semibold text-gray-500">Result status</p>
                    <p className={`mt-1 font-jost text-2xl font-bold ${average >= 40 ? "text-emerald-600" : "text-red-500"}`}>
                      {average >= 40 ? "Pass" : "Fail"}
                    </p>
                  </div>
                </div>
              </section>

              <section className={sectionClass}>
                <h2 className="border-b border-gray-100 pb-3 font-jost text-lg font-bold text-gray-800">Attendance &amp; class information</h2>
                <div className="grid gap-4 sm:grid-cols-3">
                  {[
                    ["timesSchoolOpened", "Times school opened"],
                    ["timesPresent", "Times present"],
                    ["numberOfStudentsInClass", "Number of students in class"],
                  ].map(([field, label]) => (
                    <label key={field} className="flex flex-col gap-1 text-xs font-semibold text-gray-500">
                      {label}
                      <input
                        type="number"
                        min="0"
                        step="any"
                        value={attendance[field]}
                        onChange={(event) => setAttendance((current) => ({ ...current, [field]: event.target.value }))}
                        className={inputClass}
                      />
                    </label>
                  ))}
                </div>
              </section>

              <RatingSection
                title="Affective dispositions"
                items={affective}
                onChange={(index, value) => updateRating(setAffective, index, value)}
              />
              <RatingSection
                title="Psychomotor dispositions"
                items={psychomotor}
                onChange={(index, value) => updateRating(setPsychomotor, index, value)}
              />
              <RatingSection
                title="Inclusive learning activities"
                items={inclusive}
                onChange={(index, value) => updateRating(setInclusive, index, value)}
              />

              <section className={sectionClass}>
                <h2 className="border-b border-gray-100 pb-3 font-jost text-lg font-bold text-gray-800">Remarks &amp; next term</h2>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="flex flex-col gap-1 text-xs font-semibold text-gray-500">
                    Class teacher&apos;s remark
                    <textarea rows={4} value={teacherRemark} onChange={(event) => setTeacherRemark(event.target.value)} className={inputClass} />
                  </label>
                  <label className="flex flex-col gap-1 text-xs font-semibold text-gray-500">
                    Head teacher&apos;s remark
                    <textarea rows={4} value={headRemark} onChange={(event) => setHeadRemark(event.target.value)} className={inputClass} />
                  </label>
                </div>
                <label className="flex max-w-sm flex-col gap-1 text-xs font-semibold text-gray-500">
                  Next term begins
                  <input value={nextTermBegins} onChange={(event) => setNextTermBegins(event.target.value)} className={inputClass} />
                </label>
              </section>

              {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
              {success && <p role="status" className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{success}</p>}

              <div className="flex flex-wrap justify-end gap-3 pb-6">
                <button type="button" onClick={() => navigate("/admin/results")} className="rounded-full border border-gray-300 px-6 py-3 text-sm font-semibold text-gray-600 transition hover:border-[#702b70] hover:text-[#702b70]">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded-full bg-[#f056f0] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#702b70] disabled:cursor-not-allowed disabled:opacity-60">
                  <FaSave aria-hidden="true" /> {saving ? "Saving…" : "Save changes"}
                </button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
