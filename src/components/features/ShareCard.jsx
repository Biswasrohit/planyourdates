import { useState } from 'react';
import { Copy, Check, Share2 } from 'lucide-react';

export default function ShareCard({ shareId, title }) {
  const [copied, setCopied] = useState(false);
  const shareUrl = `${window.location.origin}/date/${shareId}`;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
      // Fallback for browsers that don't support clipboard API
      const textArea = document.createElement('textarea');
      textArea.value = shareUrl;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Date Plan: ${title}`,
          text: `Check out this date itinerary I planned!`,
          url: shareUrl
        });
      } catch (err) {
        // User cancelled or error occurred
        console.log('Share cancelled or error:', err);
      }
    } else {
      // Fallback to copy
      copyToClipboard();
    }
  };

  return (
    <div className="bg-gradient-to-r from-rose-50 to-pink-50 border border-rose-200 rounded-xl p-6 shadow-sm">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-rose-900 mb-1">Share This Date</h3>
          <p className="text-sm text-slate-600">Anyone with this link can view and edit</p>
        </div>
        <Share2 className="w-5 h-5 text-rose-500" />
      </div>

      <div className="bg-white rounded-lg p-3 mb-4 border border-rose-200">
        <p className="text-sm text-slate-700 font-mono break-all">{shareUrl}</p>
      </div>

      <div className="flex gap-3">
        <button
          onClick={copyToClipboard}
          className="flex-1 flex items-center justify-center px-4 py-2 bg-rose-500 text-white rounded-lg hover:bg-rose-600 transition-colors font-medium"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 mr-2" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 mr-2" />
              Copy Link
            </>
          )}
        </button>

        {navigator.share && (
          <button
            onClick={handleNativeShare}
            className="flex items-center justify-center px-4 py-2 bg-white text-rose-500 border border-rose-300 rounded-lg hover:bg-rose-50 transition-colors font-medium"
          >
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </button>
        )}
      </div>

      <p className="text-xs text-slate-500 mt-4 text-center">
        Save this link! We don't require accounts, so we can't recover lost links.
      </p>
    </div>
  );
}
