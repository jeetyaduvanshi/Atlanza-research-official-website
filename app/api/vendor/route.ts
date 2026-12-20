import { NextRequest, NextResponse } from "next/server";
import { cleanInput, cleanList, isValidEmail, sendBrandedEmails } from "@/lib/mail";
import { SITE } from "@/lib/site";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const companyName = cleanInput(body.companyName, 160);
    const contactName = cleanInput(body.contactName, 120);
    const jobTitle = cleanInput(body.jobTitle, 120);
    const email = cleanInput(body.email, 180);
    const phone = cleanInput(body.phone, 60);
    const website = cleanInput(body.website, 240);
    const geographies = cleanInput(body.geographies, 500);
    const sampleTypes = cleanList(body.sampleTypes).join(", ");
    const panelSize = cleanInput(body.panelSize, 100);
    const methodology = cleanInput(body.methodology, 200);
    const consumerCpi = cleanInput(body.consumerCpi, 60);
    const b2bCpi = cleanInput(body.b2bCpi, 60);
    const qualityChecks = cleanInput(body.qualityChecks, 800);
    const notes = cleanInput(body.notes, 1000);

    if (!companyName || !contactName || !email || !geographies) {
      return NextResponse.json(
        { error: "Please provide company name, contact name, work email, and geographies covered." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid business email address." },
        { status: 400 }
      );
    }

    const refId = `ATL-V-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const mailResult = await sendBrandedEmails({
      adminSubject: `[Vendor Onboarding ${refId}] ${companyName}`,
      adminHeading: "New Sample Partner / Vendor Application",
      adminIntro: `${contactName} (${jobTitle || "Supply Partner"}) submitted a vendor partnership profile for ${companyName}.`,
      rows: [
        { label: "Reference ID", value: refId },
        { label: "Company Name", value: companyName },
        { label: "Contact Name", value: contactName },
        { label: "Job Title", value: jobTitle || "—" },
        { label: "Work Email", value: email },
        { label: "Phone", value: phone || "—" },
        { label: "Website", value: website || "—" },
        { label: "Geographies", value: geographies },
        { label: "Sample Types", value: sampleTypes || "—" },
        { label: "Active Panel Size", value: panelSize || "—" },
        { label: "Methodology", value: methodology || "—" },
        { label: "Indicative Consumer CPI", value: consumerCpi || "—" },
        { label: "Indicative B2B CPI", value: b2bCpi || "—" },
        { label: "Quality & Anti-Fraud", value: qualityChecks || "—" },
        { label: "Additional Notes", value: notes || "—" },
      ],
      userEmail: email,
      userSubject: `Vendor Application Received (${refId}) — ${SITE.name}`,
      userHeading: "Welcome to our 4-step vendor onboarding",
      userParagraphs: [
        `Hi ${contactName}, thank you for applying to partner with ${SITE.name} (${refId}). Our supply team reviews every partner carefully to protect data quality across our client waves.`,
        `Here is what happens next in our 4-step onboarding process:`,
        `1. Profile & Documentation Review — We verify company credentials, panel ownership, and recruitment sources (1–2 business days).`,
        `2. Quality & Security Alignment — We align on digital fingerprinting, VPN/bot blocks, redirect codes, and ESOMAR/GDPR compliance.`,
        `3. Rate Card & Commercial Setup — Confirm transparent B2B/consumer CPI tiers, reconciliation SLA, and billing terms.`,
        `4. Pilot Routing & Go-Live — Run a small controlled pilot wave before enabling regular feasibility routing.`,
      ],
      userHighlights: [
        { label: "Reference ID", value: refId },
        { label: "Company", value: companyName },
        { label: "Markets Covered", value: geographies },
        { label: "Sample Focus", value: sampleTypes || "To be confirmed" },
      ],
    });

    return NextResponse.json({
      ok: true,
      referenceId: refId,
      emailDelivered: mailResult.delivered,
      message: mailResult.delivered
        ? "Vendor application submitted. Check your inbox for our 4-step onboarding guide."
        : "Vendor application captured (SMTP not yet configured in this environment).",
    });
  } catch (error) {
    console.error("[POST /api/vendor]", error);
    return NextResponse.json(
      { error: `We could not submit your application. Please email ${SITE.email} directly.` },
      { status: 500 }
    );
  }
}
