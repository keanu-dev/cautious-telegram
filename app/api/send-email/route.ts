import { type NextRequest, NextResponse } from "next/server"
import nodemailer from "nodemailer"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    console.log("Date request submitted:", body)

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER, // Your Gmail address
        pass: process.env.GMAIL_APP_PASSWORD, // Your Gmail app password
      },
    })

    const emailContent = `
      🌹 Date Request from Amelia Cole! 🌹
      
      Response: ${body.willDate}
      Date Type: ${body.dateType}
      Stay Out of Parish: ${body.stayOutOfParish ? "Yes" : "No"}
      Stay the Night: ${body.stayTheNight ? "Yes" : "No"}
      Selected Date: ${body.selectedDate}
      
      Time to plan the perfect date! 💕
    `

    await transporter.sendMail({
      from: process.env.GMAIL_USER,
      to: process.env.GMAIL_USER, // Send to yourself
      subject: `💕 Amelia's Date Response - ${body.willDate === "yes" ? "YES!" : "Response"}`,
      text: emailContent,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <h2 style="color: #d4a373; text-align: center;">🌹 Date Request Response 🌹</h2>
          <div style="background: #fefae0; padding: 20px; border-radius: 10px; margin: 20px 0;">
            <p><strong>Response:</strong> <span style="color: ${body.willDate === "yes" ? "#22c55e" : "#ef4444"}; font-size: 18px;">${body.willDate?.toUpperCase() || "NO RESPONSE"}</span></p>
            <p><strong>Date Type:</strong> ${body.dateType || "Not selected"}</p>
            <p><strong>Stay Out of Parish:</strong> ${body.stayOutOfParish ? "Yes" : "No"}</p>
            <p><strong>Stay the Night:</strong> ${body.stayTheNight ? "Yes" : "No"}</p>
            <p><strong>Selected Date:</strong> ${body.selectedDate || "Not selected"}</p>
          </div>
          <p style="text-align: center; color: #d4a373;">Time to plan the perfect date! 💕</p>
        </div>
      `,
    })

    return NextResponse.json({ success: true, message: "Email sent successfully!" })
  } catch (error) {
    console.error("Error sending email:", error)
    return NextResponse.json({ success: false, error: "Failed to send email" }, { status: 500 })
  }
}
