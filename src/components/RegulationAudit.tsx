import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowRight, ArrowLeft, Shield } from "lucide-react";

const questions = [
  {
    id: 1,
    text: "How often do you feel mentally scattered despite high capability?",
    options: ["Rarely", "Sometimes", "Often", "Almost always"],
  },
  {
    id: 2,
    text: "Under stress, do you default to over-control, shutdown, or distraction?",
    options: ["Over-control", "Shutdown", "Distraction", "I'm not sure"],
  },
  {
    id: 3,
    text: "How much of your daily attention feels consciously directed?",
    options: ["Most of it", "About half", "Very little", "I haven't considered this"],
  },
  {
    id: 4,
    text: "Do you feel informed—or overwhelmed—by information?",
    options: ["Informed", "Mostly informed", "Often overwhelmed", "Constantly overwhelmed"],
  },
  {
    id: 5,
    text: "Are you currently optimizing performance or restoring coherence?",
    options: ["Optimizing", "Restoring", "Both", "Neither—I'm surviving"],
  },
];

const getResult = (answers: number[]) => {
  const avg = answers.reduce((a, b) => a + b, 0) / answers.length;
  if (avg <= 1)
    return "Your baseline suggests strong self-regulation. Mindsphere can help you refine precision and expand your window of tolerance further.";
  if (avg <= 2)
    return "You show a mixed regulation profile—functional but with gaps under pressure. Mindsphere's system is built for exactly this transition point.";
  return "Your nervous system is signaling a need for recalibration. Mindsphere's architecture is designed to restore coherence before optimizing performance.";
};

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const RegulationAudit = ({ open, onOpenChange }: Props) => {
  const [step, setStep] = useState(0); // 0-4 = questions, 5 = result, 6 = email
  const [answers, setAnswers] = useState<number[]>([]);
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[step] = optionIndex;
    setAnswers(newAnswers);
  };

  const next = () => {
    if (step < questions.length - 1) setStep(step + 1);
    else setStep(questions.length); // go to result
  };

  const prev = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSubmitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setEmail("");
    setSubmitted(false);
  };

  const handleOpenChange = (open: boolean) => {
    if (!open) reset();
    onOpenChange(open);
  };

  const isQuestion = step < questions.length;
  const isResult = step === questions.length;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-lg p-0 overflow-hidden border-border/50">
        {/* Progress bar */}
        <div className="h-1 bg-muted">
          <div
            className="h-full bg-primary transition-all duration-500"
            style={{ width: `${((step + 1) / (questions.length + 1)) * 100}%` }}
          />
        </div>

        <div className="p-8">
          {isQuestion && (
            <>
              <DialogHeader className="mb-8">
                <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  Question {step + 1} of {questions.length}
                </p>
                <DialogTitle className="font-serif text-xl font-semibold leading-relaxed">
                  {questions[step].text}
                </DialogTitle>
              </DialogHeader>

              <div className="space-y-3 mb-8">
                {questions[step].options.map((option, i) => (
                  <button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    className={`w-full text-left px-5 py-4 rounded-lg border transition-all duration-200 text-sm ${
                      answers[step] === i
                        ? "border-primary bg-primary/5 text-foreground"
                        : "border-border/50 hover:border-primary/30 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={prev}
                  disabled={step === 0}
                  className="text-muted-foreground"
                >
                  <ArrowLeft className="w-4 h-4 mr-1" /> Back
                </Button>
                <Button
                  size="sm"
                  onClick={next}
                  disabled={answers[step] === undefined}
                >
                  {step === questions.length - 1 ? "See Result" : "Next"}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </>
          )}

          {isResult && !submitted && (
            <div className="space-y-8">
              <div>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-4">Your Regulation Baseline</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {getResult(answers)}
                </p>
              </div>

              <form onSubmit={handleSubmitEmail} className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Join the Sovereign Waitlist to track your profile over time.
                </p>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-background"
                />
                <label className="flex items-start gap-2 text-xs text-muted-foreground">
                  <input type="checkbox" required className="mt-0.5" />
                  I consent to Mindsphere storing my email and audit data securely.
                </label>
                <Button type="submit" className="w-full">
                  Join the Sovereign Waitlist
                </Button>
              </form>
            </div>
          )}

          {isResult && submitted && (
            <div className="text-center space-y-6 py-8">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-bold">You're on the list.</h3>
              <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                Your regulation profile has been recorded. We'll be in touch as the system evolves.
              </p>
              <Button variant="outline" onClick={() => handleOpenChange(false)}>
                Close
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
