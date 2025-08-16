import { type NextRequest, NextResponse } from "next/server"
import { writeFile } from "fs/promises"
import { join } from "path"

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    // Create filename with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-")
    const filename = `amelia-response-${timestamp}.json`
    const filepath = join(process.cwd(), "data", filename)

    // Ensure data directory exists (create if it doesn't)
    try {
      await writeFile(filepath, JSON.stringify(data, null, 2))
    } catch (error) {
      // If directory doesn't exist, create it and try again
      const { mkdir } = await import("fs/promises")
      await mkdir(join(process.cwd(), "data"), { recursive: true })
      await writeFile(filepath, JSON.stringify(data, null, 2))
    }

    console.log(`Data saved to: ${filename}`)

    return NextResponse.json({
      success: true,
      message: "Data saved successfully",
      filename,
    })
  } catch (error) {
    console.error("Error saving data:", error)
    return NextResponse.json({ success: false, error: "Failed to save data" }, { status: 500 })
  }
}
