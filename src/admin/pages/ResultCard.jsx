import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import abujaLogo from "../../assets/img/abuja-result-logo.png";
import signature from "../../assets/img/signature.jpeg";
import CumulativeAnalysis from "../components/ui/CumulativeAnalysis";

const Cell = ({ children, bold, center, colSpan, rowSpan, className = "" }) => (
  <td
    colSpan={colSpan}
    rowSpan={rowSpan}
    className={[
      "border border-black px-1 py-0.5 text-[11px] leading-tight",
      bold ? "font-bold" : "font-normal",
      center ? "text-center" : "",
      className,
    ].join(" ")}
  >
    {children}
  </td>
);

const Th = ({ children, rowSpan, colSpan, className = "", left = false }) => (
  <th
    rowSpan={rowSpan}
    colSpan={colSpan}
    className={[
      "border border-black px-1 py-1 text-[11px] font-bold leading-tight bg-[#b00080] text-white",
      left ? "text-left" : "text-center",
      className,
    ].join(" ")}
  >
    {children}
  </th>
);

// Compute age in years from a dateOfBirth string or Date
function getAge(dob) {
  if (!dob) return "";
  const birth = new Date(dob);
  if (isNaN(birth)) return "";
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const notHadBirthdayYet =
    today.getMonth() < birth.getMonth() ||
    (today.getMonth() === birth.getMonth() && today.getDate() < birth.getDate());
  if (notHadBirthdayYet) age--;
  return age;
}

function getFinalRemark(avg) {
  const n = Number(avg);
  if (n >= 85) return "EXCELLENT";
  if (n >= 70) return "VERY GOOD";
  if (n >= 60) return "GOOD";
  if (n >= 50) return "AVERAGE";
  if (n >= 40) return "FAIR";
  return "POOR";
}

function formatSubjectRemark(remark) {
  const value = String(remark ?? "").trim();
  if (/^v\.?\s*good$/i.test(value)) return "VERY GOOD";
  if (/^excellent$/i.test(value)) return "EXCELLENT";
  if (/^good$/i.test(value)) return "GOOD";
  if (/^average|fair|poor|fail$/i.test(value)) {
    if (/^fail$/i.test(value)) return "POOR";
    return value.toUpperCase();
  }
  return value.toUpperCase();
}

function usesIkoroduLogo(classLevel) {
  const normalizedClass = String(classLevel ?? "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ")
    .replace(/^nursery one$/, "nursery 1");
  return new Set([
    "nursery 1", "nursery 2", "nursery 3",
    "primary 1", "primary 2", "primary 3", "primary 4", "primary 5",
  ]).has(normalizedClass);
}

export default function BellaReportCard() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [data, setData]       = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError]     = useState(null);
  const [stampSignature, setStampSignature] = useState("");
  const [ikoroduLogo, setIkoroduLogo] = useState("");
  const [brandingLoading, setBrandingLoading] = useState(true);
  const [brandingError, setBrandingError] = useState("");

  const loadData = () => {
    setLoading(true);
    setError(null);
    const portalView = window.location.pathname.startsWith("/portal/results/");
    const token = localStorage.getItem(portalView ? "portalToken" : "token");
    const url   = id
      ? `https://royalgemschoolsbackend.vercel.app/api/results/${portalView ? `portal/${id}` : id}`
      : `https://royalgemschoolsbackend.vercel.app/api/results`;

    fetch(url, {
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Server error: ${res.status} ${res.statusText}`);
        return res.json();
      })
      .then((json) => { setData(json); setLoading(false); })
      .catch((err) => { setError(err.message); setLoading(false); });
  };

  useEffect(() => { loadData(); }, [id]);

  useEffect(() => {
    let active = true;
    fetch("https://royalgemschoolsbackend.vercel.app/api/settings/school/report-card")
      .then((res) => {
        if (!res.ok) throw new Error(`Failed to load report-card branding (${res.status})`);
        return res.json();
      })
      .then((settings) => {
        if (active) {
          setStampSignature(settings.stampSignature ?? "");
          setIkoroduLogo(settings.ikoroduLogo ?? "");
        }
      })
      .catch((err) => {
        if (active) setBrandingError(err.message);
      })
      .finally(() => {
        if (active) setBrandingLoading(false);
      });
    return () => { active = false; };
  }, []);

  if (loading || brandingLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="inline-block w-10 h-10 border-4 border-gray-300 border-t-purple-700 rounded-full animate-spin mb-3" />
          <p className="text-gray-500 text-sm">Loading report card…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white border border-red-300 rounded-lg p-6 max-w-md text-center shadow">
          <p className="text-red-600 font-bold text-sm mb-1">Failed to load report</p>
          <p className="text-gray-500 text-xs mb-1">{error}</p>
          {error.includes("401") && (
            <p className="text-yellow-600 text-xs mt-1">
              Session may have expired. Please{" "}
              <button onClick={() => navigate("/login")} className="underline text-purple-600">
                log in again
              </button>.
            </p>
          )}
          <div className="flex gap-2 justify-center mt-4">
            <button onClick={() => navigate(-1)} className="px-4 py-2 border border-gray-300 text-gray-600 text-xs rounded hover:bg-gray-50">← Go Back</button>
            <button onClick={loadData} className="px-4 py-2 bg-purple-700 text-white text-xs rounded hover:bg-purple-800">Retry</button>
          </div>
        </div>
      </div>
    );
  }

  // Support both single object and array response
  const result = Array.isArray(data) ? data[0] : data;
  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-400 text-sm">No result data found.</p>
      </div>
    );
  }

  // ── Destructure — matches the shape from resultController & resultModel ──
  const student  = result.student ?? {};
  const subjects = result.subjects ?? [];
  const shouldUseIkoroduLogo = result.useIkoroduLogo ?? usesIkoroduLogo(student.classLevel);
  const isIkoroduLogo = shouldUseIkoroduLogo && Boolean(ikoroduLogo);
  const reportLogo = isIkoroduLogo ? ikoroduLogo : abujaLogo;

  // Dispositions — backend stores as { label, rating }
  const affective   = result.affectiveDispositions      ?? [];
  const psychomotor = result.psychomotorDispositions     ?? [];
  const inclusive   = result.inclusiveLearningActivities  ?? [];
  const inclusiveRating = (label) =>
    inclusive.find((item) => item.label?.trim().toLowerCase() === label.toLowerCase())?.rating ?? "";
  const psychomotorRows = [
    ...psychomotor,
    { label: "CIRCLE TIME", rating: inclusiveRating("Circle Time") },
    { label: "READING", rating: inclusiveRating("Reading") },
    {
      label: "INCLUSIVE LEARNING ACTIVITIES",
      rating: inclusiveRating("Inclusive Learning Activities") || inclusiveRating("Practical Life Exercise"),
    },
  ];
  const noOfSubjects  = subjects.filter(s => !s.isHeader).length;
  const finalGrade    = getFinalRemark(result.average);
  const termName = {
    "1st Term": "FIRST TERM",
    "2nd Term": "SECOND TERM",
    "3rd Term": "THIRD TERM",
  }[result.term] ?? result.term?.toUpperCase() ?? "";
  const ratingKeys = [
    { label: "EXCELLENT", rating: 5 },
    { label: "HIGH LEVEL", rating: 4 },
    { label: "ACCEPTABLE", rating: 3 },
    { label: "APPROACHING", rating: 2 },
    { label: "NOT ACCEPTABLE", rating: 1 },
  ];

  // Student name — backend populates either `name` (single field) or firstName/lastName
  const studentName = student.name
    ?? `${student.firstName ?? ""} ${student.lastName ?? ""}`.trim();
  const studentGender = String(student.gender ?? "")
    .trim()
    .toUpperCase();
  const studentClass = String(student.classLevel ?? "").toUpperCase();

  return (
    <div className="min-h-screen bg-gray-100 px-2 py-6 print:bg-white print:p-0">
      <style>{`
        @page { size: A4 portrait; margin: 5mm; }
        @media print {
          html, body { margin: 0; padding: 0; }
          * { -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
          .report-card { width: 100% !important; box-shadow: none !important; }
        }
      `}</style>

      <div className="mx-auto mb-4 flex max-w-[760px] justify-between print:hidden">
        <button onClick={() => navigate(-1)} className="text-sm text-gray-500 hover:text-gray-800">
          ← Back to Results
        </button>
        <button onClick={() => window.print()} className="rounded bg-[#b00080] px-4 py-2 text-sm text-white hover:bg-[#890063]">
          Print / Save PDF
        </button>
      </div>
      {brandingError && (
        <p className="mb-2 text-center text-xs text-amber-700 print:hidden">
          Report-card stamp/signature could not be loaded: {brandingError}
        </p>
      )}

      <div
        className="report-card relative mx-auto overflow-hidden border-2 border-[#b00080] bg-white shadow-lg print:shadow-none"
        style={{ width: "760px", fontFamily: "Arial, sans-serif", color: "#111" }}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 top-[150px] z-0 flex items-center justify-center overflow-hidden">
          <img src={reportLogo} alt="" className="w-[88%] rotate-[-18deg] opacity-[0.12]" />
        </div>
        <div className="relative z-10">
        <header className="grid grid-cols-[17%_1fr_13%] border-b border-black">
          <div className="flex items-center justify-center overflow-hidden border-r border-black p-1">
            <img
              src={reportLogo}
              alt="Royal Gem Mathematical Schools logo"
              className={`h-full max-h-[104px] w-full object-contain ${isIkoroduLogo ? "scale-[1.4]" : ""}`}
            />
          </div>
          <div className="text-center">
            <h1 className="bg-[#b00080] px-1 py-1 text-[20px] font-black leading-tight text-white">
              ROYAL GEM MATHEMATICAL SCHOOLS
            </h1>
            <div className="py-1 text-[12px] font-bold leading-tight">
              <p>MAIN ADDRESS: 15, Royal Gem Avenue, Ayonnusi Estate, off Sagamu Road, Ikorudu, Lagos State</p>
              <p>ANNEX: 6, Main Street, Suncity Estate, Galadimawa District, Abuja</p>
              <p>E-MAIL: school.royalgem@gmail.com. TEL NO: 07037199498, 08034091055</p>
            </div>
            <p className="bg-[#b00080] px-1 py-1 text-[14px] font-bold text-white">
              REPORT SHEET FOR {termName}, {result.session ?? ""} ACADEMIC SESSION.
            </p>
          </div>
          <div className="flex min-h-[104px] items-center justify-center border-l border-black bg-gray-100">
            {student.profilePhoto ? (
              <img src={student.profilePhoto} alt="Student" className="h-full w-full object-cover" />
            ) : (
              <span className="text-[10px] text-gray-500">PHOTO</span>
            )}
          </div>
        </header>

        <section className="grid grid-cols-3 border-b border-black text-[12px] font-semibold leading-[1.55]">
          <div className="border-r border-black px-2 py-1">
            <p>NAME: {studentName}</p>
            <p>ADMISSION NO: {student.regNumber ?? student.admissionNo ?? ""}</p>
            <p>CLASS: {studentClass}</p>
            <p>NO. IN CLASS: {result.numberOfStudentsInClass ?? ""}</p>
          </div>
          <div className="border-r border-black px-2 py-1">
            <p>TOTAL SCORE: {result.totalScore ?? ""}</p>
            <p>FINAL AVERAGE: {result.average ?? ""}</p>
            <p>CLASS AVERAGE: {result.classAverage ?? ""}</p>
            <p>FINAL GRADE: {finalGrade}</p>
          </div>
          <div className="px-2 py-1">
            <p>AGE: {getAge(student.dateOfBirth)}</p>
            <p>SEX: {studentGender}</p>
            <p>TIMES SCHOOL OPENED: {result.timesSchoolOpened ?? ""} TIME(S)</p>
            <p>PRESENT: {result.timesPresent ?? ""}</p>
          </div>
        </section>

        <table className="w-full table-fixed border-collapse border-b border-black text-[11px] leading-tight">
          <colgroup>
            <col style={{ width: "32%" }} />
            <col style={{ width: "8%" }} />
            <col style={{ width: "8%" }} />
            <col style={{ width: "8%" }} />
            <col style={{ width: "8%" }} />
            <col style={{ width: "8%" }} />
            <col style={{ width: "14%" }} />
            <col style={{ width: "14%" }} />
          </colgroup>
          <thead>
            <tr className="bg-[#b00080] text-white">
              <Th left className="border-white">SUBJECT</Th>
              <Th className="border-white">CWK<br />10%</Th>
              <Th className="border-white">HWK<br />10%</Th>
              <Th className="border-white">CA1 10%</Th>
              <Th className="border-white">CA 2<br />10%</Th>
              <Th className="border-white">EXAM<br />60%</Th>
              <Th className="border-white">TOTAL SCORE<br />(100)</Th>
              <Th className="border-white">REMARKS</Th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((sub, i) =>
              sub.isHeader ? (
                <tr key={i}>
                  <td colSpan={8} className="border border-black px-2 py-0.5 text-[11px] font-bold">
                    {sub.name}
                  </td>
                </tr>
              ) : (
                <tr key={i}>
                  <Cell bold>{sub.name}</Cell>
                  <Cell center>{sub.cf}</Cell>
                  <Cell center>{sub.hwk}</Cell>
                  <Cell center>{sub.ca1}</Cell>
                  <Cell center>{sub.ca2}</Cell>
                  <Cell center>{sub.exam}</Cell>
                  <Cell center bold>{sub.total}</Cell>
                  <Cell center bold>{formatSubjectRemark(sub.remark)}</Cell>
                </tr>
              )
            )}
          </tbody>
        </table>

        <div className="grid grid-cols-[30%_1fr] border-b border-black text-[10px] font-bold leading-tight">
          <div className="border-r border-black px-2 py-1">NO. OF SUBJECTS: {noOfSubjects}</div>
          <div className="px-2 py-1">
            GRADING: 85 - 100 = EXCELLENT; 70 - 84 = VERY GOOD; 60 - 69 = GOOD; 50 - 59 = AVERAGE; 40 - 49 = FAIR; 0 - 39 = BELOW = POOR
          </div>
        </div>

        <table className="w-full table-fixed border-collapse text-[10px] leading-tight">
          <colgroup>
            <col style={{ width: "31%" }} />
            <col style={{ width: "8%" }} />
            <col style={{ width: "25%" }} />
            <col style={{ width: "8%" }} />
            <col style={{ width: "21%" }} />
            <col style={{ width: "7%" }} />
          </colgroup>
          <thead>
            <tr className="bg-[#b00080] text-white">
              <Th className="border-white">AFFECTIVE PSYCHOMOTOR DISPOSITIONS</Th>
              <Th className="border-white">RATING</Th>
              <Th className="border-white">PSYCHOMOTOR DISPOSITIONS</Th>
              <Th className="border-white">RATING</Th>
              <Th className="border-white">RATING KEYS FOR OBSERVED TRAITS</Th>
              <Th className="border-white">RATING</Th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: Math.max(affective.length, psychomotorRows.length, ratingKeys.length) }).map((_, i) => {
              const a = affective[i];
              const p = psychomotorRows[i];
              const key = ratingKeys[i];
              return (
                <tr key={i}>
                  <Cell bold={!!a} className="uppercase">{a?.label ?? ""}</Cell>
                  <Cell center>{a?.rating ?? ""}</Cell>
                  <Cell bold={!!p} className="uppercase">{p?.label ?? ""}</Cell>
                  <Cell center>{p?.rating ?? ""}</Cell>
                  <Cell bold={!!key}>{key?.label ?? ""}</Cell>
                  <Cell center>{key?.rating ?? ""}</Cell>
                </tr>
              );
            })}
          </tbody>
        </table>

        <table className="w-full table-fixed border-collapse border-t border-black text-[11px] leading-tight">
          <colgroup>
            <col style={{ width: "76%" }} />
            <col style={{ width: "24%" }} />
          </colgroup>
          <tbody>
            <tr>
              <td colSpan={2} className="border border-black px-2 py-1 italic">
                <span className="font-bold not-italic">CLASS TEACHER&apos;S COMMENT: </span>
                {result.teacherRemark ?? ""}
              </td>
            </tr>
            <tr>
              <td className="border border-black px-2 py-1">
                <span className="font-bold">HEAD TEACHER&apos;S REMARK: </span>
                {result.headRemark ?? ""}
              </td>
              <td rowSpan={3} className="border border-black p-1 text-center align-middle">
                <div className="border-2 border-[#b00080] p-1 text-[#b00080]">
                  <img src={stampSignature || signature} alt="Principal stamp and signature" className="mx-auto h-[74px] w-full object-contain" />
                </div>
              </td>
            </tr>
            <tr>
              <td className="border border-black px-2 py-1">
                <span className="font-bold">NEXT TERM BEGINS: </span>
                {result.nextTermBegins ?? ""}
              </td>
            </tr>
            <tr>
              <td className="border border-black px-2 py-2 font-bold">STAMP &amp; SIGNATURE:</td>
            </tr>
          </tbody>
        </table>
        </div>
      </div>

      {student?._id && <CumulativeAnalysis studentId={student._id} isPortal={window.location.pathname.startsWith("/portal/results/")} />}
    </div>
  );
}