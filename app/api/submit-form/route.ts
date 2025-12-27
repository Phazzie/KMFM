import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const formData = await request.json()

    // 1. Trigger GitHub Action via repository_dispatch event
    if (process.env.GITHUB_TOKEN && process.env.GITHUB_REPO) {
      const [owner, repo] = process.env.GITHUB_REPO.split("/")

      await fetch(`https://api.github.com/repos/${owner}/${repo}/dispatches`, {
        method: "POST",
        headers: {
          Authorization: `token ${process.env.GITHUB_TOKEN}`,
          Accept: "application/vnd.github.v3+json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          event_type: "kmfm_form_submission",
          client_payload: {
            formData,
            urgency: formData.urgency || "Not specified",
            problemType: formData.problemType || "Not specified",
            timestamp: new Date().toISOString(),
          },
        }),
      })
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Form submission error:", error)
    return NextResponse.json({ success: false, error: "Failed to process form submission" }, { status: 500 })
  }
}
