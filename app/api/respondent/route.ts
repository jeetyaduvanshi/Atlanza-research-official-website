import { NextRequest, NextResponse } from "next/server";
import { cleanInput, cleanList, isValidEmail, sendBrandedEmails } from "@/lib/mail";
import { SITE } from "@/lib/site";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const fullName = cleanInput(body.fullName, 120);
    const email = cleanInput(body.email, 180);
    const phone = cleanInput(body.phone, 60);
    const languages = cleanInput(body.languages, 200);
    const gender = cleanInput(body.gender, 50);
    const ageGroup = cleanInput(body.ageGroup, 50);
    const country = cleanInput(body.country, 100);
    const city = cleanInput(body.city, 100);
    const employmentStatus = cleanInput(body.employmentStatus, 100);
    const education = cleanInput(body.education, 100);
    const industry = cleanInput(body.industry, 120);
    const jobTitle = cleanInput(body.jobTitle, 120);
    const companySize = cleanInput(body.companySize, 80);
    const householdIncome = cleanInput(body.householdIncome, 80);
    const interests = cleanList(body.interests).join(", ");
    const referral = cleanInput(body.referral, 120);
    const marketingConsent = Boolean(body.marketingConsent);

    if (!fullName || !email || !country || !ageGroup) {
      return NextResponse.json(
        { error: "Please fill in your name, email, country, and age group." },
        { status: 400 }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (!marketingConsent) {
      return NextResponse.json(
        { error: "Please confirm consent to receive survey invitations before registering." },
        { status: 400 }
      );
    }

    const refId = `ATL-P-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    const mailResult = await sendBrandedEmails({
      adminSubject: `[Panel Signup ${refId}] ${fullName} — ${country}`,
      adminHeading: "New Research Panel Member Registration",
      adminIntro: `A new respondent registered on ${SITE.domain} with explicit survey invitation consent.`,
      rows: [
        { label: "Member Ref", value: refId },
        { label: "Full Name", value: fullName },
        { label: "Email", value: email },
        { label: "Phone", value: phone || "—" },
        { label: "Languages", value: languages || "—" },
        { label: "Gender / Age", value: `${gender || "—"} · ${ageGroup}` },
        { label: "Location", value: [city, country].filter(Boolean).join(", ") },
        { label: "Employment", value: employmentStatus || "—" },
        { label: "Education", value: education || "—" },
        { label: "Industry", value: industry || "—" },
        { label: "Job Title", value: jobTitle || "—" },
        { label: "Company Size", value: companySize || "—" },
        { label: "Household Income", value: householdIncome || "—" },
        { label: "Interests", value: interests || "—" },
        { label: "Referral Source", value: referral || "—" },
        { label: "Invitation Consent", value: "Yes (Opt-In Confirmed)" },
      ],
      userEmail: email,
      userSubject: `Welcome to the ${SITE.shortName} Research Panel (${refId})`,
      userHeading: "You're registered for upcoming studies",
      userParagraphs: [
        `Hi ${fullName}, welcome to the ${SITE.name} global research panel! Your profile (${refId}) helps us match you only with relevant B2B or consumer surveys.`,
        `When a study fits your background, you will receive an email invitation displaying the estimated survey length, topic area, and reward details upfront.`,
        `Your participation is always voluntary, your responses remain strictly confidential, and you can unsubscribe or request data deletion at any time by replying to ${SITE.email}.`,
      ],
      userHighlights: [
        { label: "Member ID", value: refId },
        { label: "Country", value: country },
        { label: "Age Group", value: ageGroup },
        { label: "Consent Status", value: "Opted In" },
      ],
    });

    return NextResponse.json({
      ok: true,
      referenceId: refId,
      emailDelivered: mailResult.delivered,
      message: mailResult.delivered
        ? "Welcome aboard! Your panel registration is complete and a confirmation email has been sent."
        : "Panel registration captured (SMTP not yet configured in this environment).",
    });
  } catch (error) {
    console.error("[POST /api/respondent]", error);
    return NextResponse.json(
      { error: `We could not complete your registration. Please email ${SITE.email} directly.` },
      { status: 500 }
    );
  }
}
