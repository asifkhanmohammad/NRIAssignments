import React, { useEffect, useState } from 'react';
import { fetchReviews, createReview, deleteReview } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import Swal from 'sweetalert2';
import { Star, MessageSquare, Trash2, Send } from 'lucide-react';

const Reviews = () => {
  const { user, isAdmin } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  // Form states
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    setLoading(true);
    try {
      const { data } = await fetchReviews();
      if (data.success) {
        setReviews(data.reviews);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      Swal.fire({
        icon: 'warning',
        title: 'Sign In Required',
        text: 'Please log in to submit a review.',
        background: '#0f172a',
        color: '#f8fafc'
      });
      return;
    }

    setSubmitting(true);
    try {
      const { data } = await createReview({ rating: parseInt(rating), review: reviewText });
      if (data.success) {
        Swal.fire({
          icon: 'success',
          title: 'Review Posted',
          text: data.message,
          timer: 1500,
          background: '#0f172a',
          color: '#f8fafc'
        });
        setReviewText('');
        setRating(5);
        loadReviews();
      }
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: err.response?.data?.message || 'Failed to submit review',
        background: '#0f172a',
        color: '#f8fafc'
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    const res = await Swal.fire({
      title: 'Delete Review?',
      text: 'Remove this review permanently?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#ef4444',
      background: '#0f172a',
      color: '#f8fafc'
    });

    if (res.isConfirmed) {
      await deleteReview(id);
      loadReviews();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs uppercase font-semibold text-amber-400 tracking-wider">
          Verified Guest Feedback
        </span>
        <h1 className="text-4xl font-bold font-serif text-slate-100">
          Reviews & <span className="gold-gradient-text">Ratings</span>
        </h1>
        <p className="text-slate-400 text-sm">
          Discover why epicureans and fine dining lovers choose L'Étoile Gourmet Bistro.
        </p>
      </div>

      {/* Review Submission Form */}
      {user && (
        <div className="glass-panel max-w-2xl mx-auto rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-4 shadow-xl">
          <h3 className="font-serif font-bold text-slate-100 text-xl">Write a Guest Review</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div>
              <label className="block text-xs font-semibold uppercase text-slate-300 mb-2">
                Overall Rating
              </label>
              <div className="flex items-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="p-1 text-amber-400 hover:scale-110 transition focus:outline-none"
                  >
                    <Star className={`w-6 h-6 ${star <= rating ? 'fill-amber-400' : 'text-slate-700'}`} />
                  </button>
                ))}
                <span className="text-sm font-bold text-amber-400 ml-2">{rating}/5 Stars</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-300 mb-1">
                Your Dining Experience
              </label>
              <textarea
                rows="4"
                placeholder="Share your thoughts on the dishes, service, and ambiance..."
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-100 focus:outline-none focus:border-amber-400"
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 rounded-xl gold-gradient-bg text-slate-950 font-bold text-sm shadow-md hover:opacity-95 transition flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>Submit Review</span>
            </button>

          </form>
        </div>
      )}

      {/* Reviews List */}
      {loading ? (
        <Loader text="Loading Guest Reviews..." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((rev) => (
            <div key={rev.review_id} className="glass-card rounded-2xl p-6 border border-slate-800 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  {isAdmin && (
                    <button
                      onClick={() => handleDelete(rev.review_id)}
                      className="p-1 text-rose-400 hover:bg-rose-500/10 rounded transition"
                      title="Moderate Review"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">"{rev.review}"</p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span className="font-semibold text-slate-200">{rev.customer_name || 'Guest User'}</span>
                <span>{new Date(rev.created_at || Date.now()).toLocaleDateString()}</span>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

export default Reviews;
