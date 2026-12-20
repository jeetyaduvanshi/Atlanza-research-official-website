import { NextRequest, NextResponse } from "next/server";
import { cleanInput, isValidEmail, sendBrandedEmails } from "@/lib/mail";
import { SITE } from "@/lib/site";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const name = cleanInput(body.name, 120);
    const company = cleanInput(body.company, 160);
    const email = cleanInput(body.email, 180);
    const country = cleanInput(body.country, 180);
    const sampleType = cleanInput(body.sampleType, 100);
    const audience = cleanInput(body.audience, 1200);
    const completes = cleanInput(body.completes, 60);
    const loi = cleanInput(body.loi, 40);
    const ir = cleanInput(body.ir, 40);
    const methodology = cleanInput(body.methodology, 100);
    const timeline = cleanInput(body.timeline, 100);
    const surveyLink = cleanInput(body.surveyLink, 400);

    if (!name || !company || !email || !country || !sampleType || !completes) {
      return NextResponse.json(
        { error: "Please complete all required study fields before submitting." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid work email address." },
        { status: 400 }
      );
    }

    if (surveyLink && !/^https?:\/\//i.test(surveyLink)) {
      return NextResponse.json(
        { error: "Survey link must begin with http:// or https://." },
        { status: 400 }
      );
    }

    const refId = `ATL-F-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const mailResult = await sendBrandedEmails({
      adminSubject: `[Feasibility ${refId}] ${company} — ${sampleType} (n=${completes})`,
      adminHeading: "New Feasibility & CPI Request",
      adminIntro: `Reference ${refId} submitted by ${name} at ${company}. Respond within the < 45 min SLA.`,
      rows: [
        { label: "Reference ID", value: refId },
        { label: "Contact Name", value: name },
        { label: "Company / Agency", value: company },
        { label: "Work Email", value: email },
        { label: "Markets / Region", value: country },
        { label: "Sample Type", value: sampleType },
        { label: "Target Audience", value: audience || "Not specified" },
        { label: "Target Completes (n)", value: completes },
        { label: "LOI (Minutes)", value: loi || "Not specified" },
        { label: "Expected IR (%)", value: ir || "TBD" },
        { label: "Methodology", value: methodology || "Online Survey" },
        { label: "Field Timeline", value: timeline || "Standard" },
        { label: "Survey / Draft Link", value: surveyLink || "None provided" },
      ],
      userEmail: email,
      userSubject: `Feasibility Request Received (${refId}) — ${SITE.shortName} < 45m SLA`,
      userHeading: "Your feasibility request is with our PM desk",
      userParagraphs: [
        `Hi ${name}, thank you for sending your project spec (${refId}). Our feasibility team is reviewing market capacity, incidence assumptions, and project-level CPI right now.`,
        `Under our < 45 minute SLA during active global coverage hours, you will receive an honest feasibility readout — including pilot wave options if helpful — with zero minimum spend or lock-in.`,
        `If your study requires immediate adjustments or you have a screener attachment to share, simply reply to this email.`,
      ],
      userHighlights: [
        { label: "Reference ID", value: refId },
        { label: "Sample Type", value: sampleType },
        { label: "Markets / Region", value: country },
        { label: "Target Completes", value: `n = ${completes}` },
        { label: "LOI / IR", value: `${loi || "—"} min · ${ir || "TBD"}` },
      ],
    });

    return NextResponse.json({
      ok: true,
      referenceId: refId,
      emailDelivered: mailResult.delivered,
      message: mailResult.delivered
        ? "Feasibility request received. A confirmation email is on its way, and our desk will respond within 45 minutes."
        : "Feasibility request captured (SMTP not yet configured in this environment). Our desk SLA is < 45 minutes once live.",
    });
  } catch (error) {
    console.error("[POST /api/feasibility]", error);
    return NextResponse.json(
      { error: `We could not process your request right now. Please email ${SITE.email} directly.` },
      { status: 500 }
    );
  }
}
