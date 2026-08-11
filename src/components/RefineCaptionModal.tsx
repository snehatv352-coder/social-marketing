import React, { useState } from 'react';
import { PostItem } from '../types';
import { Sparkles, X, Wand2, Check, RefreshCw, ArrowRight } from 'lucide-react';

interface RefineCaptionModalProps {
  post: PostItem;
  brandName: string;
  brandVoice: string;
  onClose: () => void;
  onApplyRefine: (updatedPost: PostItem) => void;
}

const PRESET_INSTRUCTIONS = [
  'Make hook catchier & curiosity-driven',
  'Shorten caption & make it punchier',
  'Add sales urgency & clear value offer',
  'Add friendly emojis & line breaks',
  'Make tone more authoritative & B2B',
  'Add a strong question to drive comments'
];

export const RefineCaptionModal: React.FC<RefineCaptionModalProps> = ({
  post,
  brandName,
  brandVoice,
  onClose,
  onApplyRefine
}) => {
  const [instruction, setInstruction] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [revisedCaption, setRevisedCaption] = useState(post.caption);
  const [revisedCta, setRevisedCta] = useState(post.cta);
  const [altHooks, setAltHooks] = useState<string[]>([]);

  const handleRefine = async (customInst?: string) => {
    const instToUse = customInst || instruction;
    if (!instToUse.trim()) return;

    setIsProcessing(true);

    try {
      const response = await fetch('/api/refine-caption', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          post,
          instruction: instToUse,
          brandVoice,
          brandName
        })
      });

      const data = await response.json();
      if (data.caption) {
        setRevisedCaption(data.caption);
      }
      if (data.cta) {
        setRevisedCta(data.cta);
      }
      if (data.alternativeHooks) {
        setAltHooks(data.alternativeHooks);
      }
    } catch (err) {
      console.error('Failed to refine caption:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSelectHook = (hook: string) => {
    const lines = revisedCaption.split('\n');
    lines[0] = hook;
    setRevisedCaption(lines.join('\n'));
  };

  const handleSave = () => {
    const updatedPost: PostItem = {
      ...post,
      caption: revisedCaption,
      cta: revisedCta
    };
    onApplyRefine(updatedPost);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl text-white">
        
        {/* Modal Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <h3 className="font-bold text-sm text-white">AI Caption Polish & Hook Studio</h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Preset Refine Chips */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              Select Quick AI Enhancement Preset
            </label>
            <div className="flex flex-wrap gap-2">
              {PRESET_INSTRUCTIONS.map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setInstruction(preset);
                    handleRefine(preset);
                  }}
                  disabled={isProcessing}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-purple-600/20 hover:border-purple-500/50 border border-slate-700 text-slate-200 hover:text-purple-300 transition-all text-left flex items-center space-x-1.5 disabled:opacity-50"
                >
                  <Wand2 className="w-3 h-3 text-purple-400" />
                  <span>{preset}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Custom Instruction Prompt */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Or type custom instruction (e.g., Add a story hook about morning coffee)..."
              value={instruction}
              onChange={(e) => setInstruction(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter') handleRefine(); }}
              className="flex-1 px-3.5 py-2.5 rounded-xl text-xs bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              onClick={() => handleRefine()}
              disabled={isProcessing || !instruction.trim()}
              className="px-4 py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs rounded-xl flex items-center space-x-1.5 transition-all disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isProcessing ? 'animate-spin' : ''}`} />
              <span>{isProcessing ? 'Polishing...' : 'Apply AI'}</span>
            </button>
          </div>

          {/* Alternative Hooks Section */}
          {altHooks.length > 0 && (
            <div className="p-4 bg-purple-500/10 border border-purple-500/30 rounded-xl space-y-2">
              <span className="text-xs font-bold text-purple-300 block">
                Click an Alternative Opening Hook to Apply Immediately:
              </span>
              <div className="space-y-1.5">
                {altHooks.map((hook, hIdx) => (
                  <button
                    key={hIdx}
                    onClick={() => handleSelectHook(hook)}
                    className="w-full text-left p-2.5 rounded-lg bg-slate-800/90 hover:bg-purple-900/40 text-xs text-white font-medium border border-slate-700 transition-all flex items-start space-x-2"
                  >
                    <ArrowRight className="w-3.5 h-3.5 text-purple-400 mt-0.5 flex-shrink-0" />
                    <span>{hook}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Editable Caption Textarea */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
              Revised Caption Text (Editable)
            </label>
            <textarea
              rows={8}
              value={revisedCaption}
              onChange={(e) => setRevisedCaption(e.target.value)}
              className="w-full p-4 rounded-xl text-xs bg-slate-800 border border-slate-700 text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500 font-sans leading-relaxed"
            />
          </div>

          {/* Editable CTA */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
              Call To Action
            </label>
            <input
              type="text"
              value={revisedCta}
              onChange={(e) => setRevisedCta(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl text-xs bg-slate-800 border border-slate-700 text-emerald-400 font-bold focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl transition-all"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center space-x-1.5 transition-all"
          >
            <Check className="w-4 h-4" />
            <span>Save Polish Changes</span>
          </button>
        </div>

      </div>
    </div>
  );
};
