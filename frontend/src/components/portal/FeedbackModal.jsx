import React, { useState } from 'react';
import { X, Star } from 'lucide-react';
import { usePortal } from '../../hooks/usePortal';

export const FeedbackModal = ({ appointment, onClose }) => {
  const { submitFeedback } = usePortal();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');

  if (!appointment) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      setError('Please share a brief comment about your counselling session.');
      return;
    }
    submitFeedback(appointment.id, { rating, comment });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-xs">
      <div className="bg-card text-foreground w-full max-w-md rounded-3xl shadow-2xl border border-border overflow-hidden">
        <div className="bg-[#f4e6dd] dark:bg-background px-6 py-4 flex items-center justify-between border-b border-border">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#1f6e58] dark:text-sage-400">
              Session Feedback &amp; Rating
            </p>
            <h3 className="text-base font-extrabold text-foreground">
              {appointment.counsellorName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-card/80 text-muted hover:bg-card hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-foreground mb-2">
              How helpful was your session?
            </label>
            <div className="flex items-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1.5 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 transition-colors focus:outline-none"
                >
                  <Star
                    className={`w-7 h-7 transition-colors ${
                      star <= rating
                        ? 'fill-amber-400 text-amber-500'
                        : 'text-muted/40'
                    }`}
                  />
                </button>
              ))}
              <span className="ml-2 text-xs font-bold text-foreground">
                {rating}.0 / 5.0
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-foreground mb-1.5">
              Your Review
            </label>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => {
                setComment(e.target.value);
                if (error) setError('');
              }}
              placeholder="Share what worked well or how the session helped you..."
              className="w-full rounded-xl border border-border bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-[#1f6e58]"
            />
            {error && <p className="mt-1 text-xs text-rose-600 dark:text-rose-400 font-medium">{error}</p>}
          </div>

          <div className="flex justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-border text-xs font-semibold text-foreground hover:bg-background"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-full bg-[#eb6c44] hover:bg-[#e15e35] text-white text-xs font-bold uppercase tracking-wider"
            >
              Submit Feedback
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
