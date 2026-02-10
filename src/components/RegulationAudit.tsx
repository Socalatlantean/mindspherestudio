import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowRight, ArrowLeft, Shield } from "lucide-react";

const questions = [
  {
    id: 1,
    text: "When someone disrespects you unexpectedly, what is your first internal \"spark\"?",
    options: [
      "I get hot or angry immediately",
      "I go cold and shut down",
      "I feel the hook, but I can pause",
    ],
  },
  {
    id: 2,
    text: "How much of your daily life feels like Automatic Pilot?",
    options: [
      "Almost all of it—emails and alerts run me",
      "Half and half—I get moments of clarity",
      "I architect my day intentionally",
    ],
  },
  {
    id: 3,
    text: "If we looked at your \"Secret Life\"—the thoughts you don't share—would it match your public self?",
    options: [
      "Not at all",
      "Mostly, but I hide the messy parts",
      "Fully aligned",
    ],
  },
];

const getResult = (answers: number[]) => {
  const avg = answers.reduce((a, b) => a + b, 0) / answers.length;
  if (avg >= 2)
    return {
      status: "Integrated Window of Tolerance",
      body: "Your system shows signs of intentional regulation. You're operating with awareness. Mindsphere can help you expand precision and deepen sovereignty.",
    };
  if (avg >= 1)
    return {
      status: "Mixed Regulation Profile",
      body: "Your system toggles between clarity and reactivity. Automatic Pilot is partially active. Mindsphere is built for exactly this transition point.",
    };
  return {
    status: "Narrow Window of Tolerance",
    body: "Your system is currently vulnerable to reactivity and external manipulation. Automatic Pilot is active. Mindsphere's architecture is designed to restore coherence before optimizing performance.",
  };
};

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const RegulationAudit = ({ open, onOpenChange }: Props) => {
  const [step, setStep] = useState(0);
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
    else setStep(questions.length);
  };

  const prev = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSubmitEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) setSubmitted(true);
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setEmail("");
    setSubmitted(false);
  };

  const handleOpenChange = (v: boolean) => {
    if (!v) reset();
    onOpenChange(v);
  };

  const isQuestion = step < questions.length;
  const isResult = step === questions.length;
  const result = isResult ? getResult(answers) : null;

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-lg p-0 overflow-hidden border-border/30 glass-card bg-card/80">
        {/* Progress bar */}
        <div className="h-0.5 bg-muted">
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
                  System Check {step + 1} of {questions.length}
                </p>
                <DialogTitle className="font-serif text-xl font-semibold leading-relaxed text-foreground">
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
                        ? "border-primary/60 bg-primary/10 text-foreground glow-border"
                        : "border-border/30 hover:border-primary/30 text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="flex justify-between items-center">
                <Button variant="ghost" size="sm" onClick={prev} disabled={step === 0} className="text-muted-foreground">
                  <ArrowLeft className="w-4 h-4 mr-1" /> Back
                </Button>
                <Button size="sm" onClick={next} disabled={answers[step] === undefined}>
                  {step === questions.length - 1 ? "See Result" : "Next"}
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </>
          )}

          {isResult && !submitted && result && (
            <div className="space-y-8">
              <div>
                {/* Glowing tolerance map */}
                <div className="w-full h-24 rounded-xl bg-gradient-to-r from-primary/5 via-primary/15 to-primary/5 border border-primary/20 flex items-center justify-center mb-6 animate-pulse-glow">
                  <div className="text-center">
                    <p className="text-[10px] uppercase tracking-[0.25em] text-primary/60 mb-1">System Status</p>
                    <p className="text-sm font-medium text-primary">{result.status}</p>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {result.body}
                </p>
              </div>

              <form onSubmit={handleSubmitEmail} className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Begin Stage 1: The Tactical Baseline
                </p>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="bg-background/50 border-border/30"
                />
                <label className="flex items-start gap-2 text-xs text-muted-foreground">
                  <input type="checkbox" required className="mt-0.5 accent-primary" />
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
              <div className="w-16 h-16 rounded-full bg-primary/10 glow-border flex items-center justify-center mx-auto">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-foreground">You're on the list.</h3>
              <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                Your regulation profile has been recorded. We'll be in touch as the system evolves.
              </p>
              <Button variant="outline" onClick={() => handleOpenChange(false)} className="border-border/30">
                Close
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
