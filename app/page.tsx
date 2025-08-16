"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import { Heart, ArrowRight, ArrowLeft } from "lucide-react"

const steps = [
  "I have something to say",
  "I have something to ask",
  "I would like to know...",
  "Where & How Long?",
  "Pick a Date",
]

export default function DateWizard() {
  const [currentStep, setCurrentStep] = useState(0)
  const [showNoDialog, setShowNoDialog] = useState(false)
  const [showFinalNoDialog, setShowFinalNoDialog] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [answers, setAnswers] = useState({
    willDate: "",
    dateType: "",
    stayOutOfParish: false,
    stayTheNight: false,
    selectedDate: undefined as Date | undefined,
  })

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleNoClick = () => {
    setShowNoDialog(true)
  }

  const handleFinalNoClick = () => {
    setShowNoDialog(false)
    setShowFinalNoDialog(true)
  }

  const handleYesClick = () => {
    setAnswers({ ...answers, willDate: "yes" })
    handleNext()
  }

  const handleDateTypeSelect = (type: string) => {
    setAnswers({ ...answers, dateType: type })
    handleNext()
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    try {
      const formData = {
        timestamp: new Date().toISOString(),
        willDate: answers.willDate,
        dateType: answers.dateType,
        stayOutOfParish: answers.stayOutOfParish,
        stayTheNight: answers.stayTheNight,
        selectedDate: answers.selectedDate?.toISOString(),
      }

      // Save data to file
      const saveResponse = await fetch("/api/save-data", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!saveResponse.ok) {
        console.error("Failed to save data")
      }

      // Send email notification
      const emailResponse = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      })

      if (!emailResponse.ok) {
        console.error("Failed to send email")
      }

      setShowSuccessModal(true)
    } catch (error) {
      console.error("Error during submission:", error)
      setShowSuccessModal(true) // Show modal anyway for user experience
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="font-serif text-3xl text-primary mb-4">Hear me out</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-6">
                <div className="bg-accent/10 rounded-lg p-6 border-l-4 border-primary">
                  <p className="text-lg leading-relaxed text-card-foreground font-medium">
                    Hey, I know we've been apart for a long time, and we've both drifted. Things might not feel as
                    strong as they did a few years ago, but{" "}
                    <span className="text-primary font-semibold">
                      I still see you as the most beautiful woman in the world and the person of my dreams
                    </span>
                    , flaws and all.
                  </p>
                </div>

                <div className="bg-background/50 rounded-lg p-6 border border-muted">
                  <p className="text-lg leading-relaxed text-card-foreground">
                    We've each been focusing on getting our lives together, and I feel more ready than ever to give this
                    another chance, because{" "}
                    <em className="text-primary font-medium">I can't obsess over anyone else the way I can with you</em>
                    , and I don't think anyone comes close to even deserving that side of me.{" "}
                    <span className="text-accent font-semibold">
                      No one's smile makes me feel butterflies the way yours does.
                    </span>
                  </p>
                  <p className="text-lg leading-relaxed text-card-foreground mt-4">
                    When I make you happy, or make something even a little bit easier for you; it makes me feel worth
                    something. I want to try my hardest to love you the way I used to, and to fall for you all over
                    again so I can{" "}
                    <span className="text-primary font-semibold">dedicate my life to making you smile.</span>
                  </p>
                </div>

                <div className="bg-accent/5 rounded-lg p-6 border-2 border-dashed border-accent/30">
                  <p className="text-lg leading-relaxed text-card-foreground">
                    If you're not interested in taking this journey with me, I completely understand. But I want you to
                    know that despite the distance,{" "}
                    <span className="text-primary font-semibold">
                      you've been on my mind constantly for the past couple months
                    </span>{" "}
                    (around the time you left), and because of that all I've been thinking about is how I could make an
                    impression big enough for you to notice how serious I am about{" "}
                    <span className="text-accent font-bold text-xl">making you the happiest girl in the world.</span>
                  </p>
                </div>
              </div>
              <div className="flex justify-end">
                <Button onClick={handleNext} className="bg-primary hover:bg-primary/90">
                  Next <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )

      case 1:
        return (
          <Card className="max-w-xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="font-serif text-3xl text-primary mb-4">The Big Question</CardTitle>
            </CardHeader>
            <CardContent className="space-y-8 text-center">
              <p className="text-xl text-card-foreground leading-relaxed">
                Amelia Cole, would you make me the happiest Munch in the world and go on a date with me? (Like a real
                date, not just us hanging out)
              </p>
              <div className="flex gap-4 justify-center">
                <Button
                  onClick={handleYesClick}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 text-lg"
                >
                  Yes! 💕
                </Button>
                <Button onClick={handleNoClick} variant="outline" className="px-8 py-3 text-lg bg-transparent">
                  No
                </Button>
              </div>
            </CardContent>
          </Card>
        )

      case 2:
        return (
          <Card className="max-w-xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="font-serif text-2xl text-primary mb-4">What Kind of Date?</CardTitle>
              <CardDescription>Choose what sounds most appealing to you</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {["Date Night", "Movies", "Picnic", "Surprise me"].map((option) => (
                <Button
                  key={option}
                  onClick={() => handleDateTypeSelect(option)}
                  variant="outline"
                  className="w-full py-6 text-lg hover:bg-primary hover:text-primary-foreground"
                >
                  {option}
                </Button>
              ))}
            </CardContent>
          </Card>
        )

      case 3:
        return (
          <Card className="max-w-xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="font-serif text-2xl text-primary mb-4">Location & Stay Preferences</CardTitle>
              <CardDescription>Let me know your preferences</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="outOfParish"
                    checked={answers.stayOutOfParish}
                    onCheckedChange={(checked) => setAnswers({ ...answers, stayOutOfParish: checked as boolean })}
                    className="mt-1 bg-white border-2 border-muted data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <label htmlFor="outOfParish" className="text-sm leading-relaxed">
                    Would you like to stay out of parish? (at Sabina Inn Hotel)
                  </label>
                </div>
                <div className="flex items-start space-x-3">
                  <Checkbox
                    id="stayNight"
                    checked={answers.stayTheNight}
                    onCheckedChange={(checked) => setAnswers({ ...answers, stayTheNight: checked as boolean })}
                    className="mt-1 bg-white border-2 border-muted data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <label htmlFor="stayNight" className="text-sm leading-relaxed">
                    Would you mind staying the night? (Don't worry, I don't plan on overstepping any boundaries)
                  </label>
                </div>
              </div>
              <div className="flex justify-between">
                <Button onClick={handleBack} variant="outline">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button onClick={handleNext} className="bg-primary hover:bg-primary/90">
                  Next <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )

      case 4:
        return (
          <Card className="max-w-xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="font-serif text-2xl text-primary mb-4">Pick Your Perfect Date</CardTitle>
              <CardDescription>
                When would you like to go on this date? (I know between getting settled after coming back, and getting
                started with school you'll be really busy, so I doesn't have to be anytime soon. Honestly you'd make me
                really happy just considering this)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex justify-center">
                <Calendar
                  mode="single"
                  selected={answers.selectedDate}
                  onSelect={(date) => setAnswers({ ...answers, selectedDate: date })}
                  disabled={(date) => date < new Date()}
                  className="rounded-md border"
                />
              </div>
              <div className="flex justify-between">
                <Button onClick={handleBack} variant="outline">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <Button
                  onClick={handleSubmit}
                  className="bg-accent hover:bg-accent/90 text-accent-foreground"
                  disabled={!answers.selectedDate || isSubmitting}
                >
                  {isSubmitting ? "Sending..." : "Send My Answer 💕"}
                </Button>
              </div>
            </CardContent>
          </Card>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl md:text-5xl text-primary mb-2 flex items-center justify-center gap-2">
            <Heart className="h-8 w-8 text-accent" />
            Hope You Say Yes
            <Heart className="h-8 w-8 text-accent" />
          </h1>
          <p className="text-muted-foreground text-lg">A special question deserves a special way to ask</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            {steps.map((step, index) => (
              <div
                key={step}
                className={`flex-1 text-center text-sm font-medium ${
                  index <= currentStep ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {step}
              </div>
            ))}
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Step Content */}
        {renderStepContent()}

        {/* No Dialog */}
        <Dialog open={showNoDialog} onOpenChange={setShowNoDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="text-center font-serif text-xl">Hold on... 🤔</DialogTitle>
              <DialogDescription className="text-center text-lg">
                I don't think you read that right. Try again! 😊
              </DialogDescription>
            </DialogHeader>
            <div className="flex gap-4 justify-center mt-4">
              <Button
                onClick={() => {
                  setShowNoDialog(false)
                  handleYesClick()
                }}
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
              >
                Yes! 💕
              </Button>
              <Button onClick={handleFinalNoClick} variant="outline">
                No (Really?)
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Final No Dialog */}
        <Dialog open={showFinalNoDialog} onOpenChange={setShowFinalNoDialog}>
          <DialogContent className="max-w-md mx-4">
            <DialogHeader>
              <DialogTitle className="text-center font-serif text-lg md:text-xl">I understand 💔</DialogTitle>
              <DialogDescription className="text-center text-sm md:text-base leading-relaxed">
                That sucks, but I understand; no hard feelings, I hope you find someone else that loves and cares for
                you way more than I ever did.
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-center mt-4">
              <Button onClick={() => setShowFinalNoDialog(false)} variant="outline">
                Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>

        {/* Success Modal */}
        <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
          <DialogContent className="max-w-md mx-4">
            <DialogHeader>
              <DialogTitle className="text-center font-serif text-xl text-primary flex items-center justify-center gap-2">
                Thank You! <Heart className="h-6 w-6 text-accent fill-current" />
              </DialogTitle>
              <DialogDescription className="text-center text-base leading-relaxed mt-4">
                Thanks for saying yes, I'm sure I'll be happy when I get this email ♥
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-center mt-6">
              <Button onClick={() => setShowSuccessModal(false)} className="bg-primary hover:bg-primary/90">
                Close
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}
