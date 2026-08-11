import React, { useState } from 'react';
import { MarketingCampaignResult } from '../types';
import { Download, FileText, Table, Copy, Check, X } from 'lucide-react';

interface ExportModalProps {
  campaign: MarketingCampaignResult;
  onClose: () => void;
}

export const ExportModal: React.FC<ExportModalProps> = ({ campaign, onClose }) => {
  const [copied, setCopied] = useState(false);

  // Generate CSV data string
  const generateCSV = (): string => {
    const headers = ['Day', 'Date', 'Time', 'Platform', 'Content Type', 'Topic', 'Caption', 'Hashtags', 'CTA'];
    const rows = campaign.calendar.map(p => {
      const hashtags = [
        ...p.hashtags.brand,
        ...p.hashtags.niche,
        ...p.hashtags.audience,
        ...p.hashtags.trending
      ].join(' ');

      const cleanCaption = `"${p.caption.replace(/"/g, '""')}"`;
      const cleanTopic = `"${p.topic.replace(/"/g, '""')}"`;
      const cleanCta = `"${p.cta.replace(/"/g, '""')}"`;

      return [p.dayNumber, p.date, p.time, p.platform, p.contentType, cleanTopic, cleanCaption, `"${hashtags}"`, cleanCta].join(',');
    });

    return [headers.join(','), ...rows].join('\n');
  };

  // Generate Markdown Brief string
  const generateMarkdown = (): string => {
    let md = `# Social Media Marketing Brief - ${campaign.brief.brandName}\n\n`;
    md += `## A. Brand Brief\n`;
    md += `- **Brand Name:** ${campaign.brief.brandName}\n`;
    md += `- **Target Audience:** ${campaign.brief.targetAudience}\n`;
    md += `- **Brand Voice:** ${campaign.brief.brandVoice}\n`;
    md += `- **Primary Goal:** ${campaign.brief.mainGoal}\n\n`;

    md += `## B. Content Strategy\n`;
    md += `${campaign.strategy.overallStrategy}\n\n`;

    md += `## C. 7-Day Content Calendar\n\n`;
    md += `| Day | Date | Time | Platform | Content Type | Topic | Caption | Hashtags | CTA |\n`;
    md += `|---|---|---|---|---|---|---|---|---|\n`;

    campaign.calendar.forEach(p => {
      const hashtags = [...p.hashtags.brand, ...p.hashtags.niche].join(' ');
      const singleLineCaption = p.caption.replace(/\n/g, ' ');
      md += `| Day ${p.dayNumber} | ${p.date} | ${p.time} | ${p.platform} | ${p.contentType} | ${p.topic} | ${singleLineCaption} | ${hashtags} | ${p.cta} |\n`;
    });

    md += `\n## D. Detailed Captions & Hashtags\n\n`;
    campaign.calendar.forEach(p => {
      md += `### Day ${p.dayNumber}: ${p.topic} (${p.platform})\n`;
      md += `**Time:** ${p.date} @ ${p.time}\n\n`;
      md += `**Caption:**\n${p.caption}\n\n`;
      md += `**Hashtags:** ${[...p.hashtags.brand, ...p.hashtags.niche, ...p.hashtags.audience, ...p.hashtags.trending].join(' ')}\n\n`;
      md += `**CTA:** ${p.cta}\n\n---\n\n`;
    });

    return md;
  };

  const handleDownloadCSV = () => {
    const csvContent = generateCSV();
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${campaign.brief.brandName.replace(/\s+/g, '_')}_Content_Calendar.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDownloadMarkdown = () => {
    const mdContent = generateMarkdown();
    const blob = new Blob([mdContent], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${campaign.brief.brandName.replace(/\s+/g, '_')}_Marketing_Brief.md`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopyMarkdown = () => {
    const md = generateMarkdown();
    navigator.clipboard.writeText(md);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl text-white">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center space-x-2">
            <Download className="w-4 h-4 text-indigo-400" />
            <h3 className="font-bold text-sm text-white">Export Marketing Campaign</h3>
          </div>

          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Export Options */}
        <div className="p-6 space-y-4">
          <p className="text-xs text-slate-300">
            Export the complete 7-day social media plan for <strong className="text-white">{campaign.brief.brandName}</strong> in your preferred format:
          </p>

          <div className="space-y-3">
            {/* CSV Export Button */}
            <button
              onClick={handleDownloadCSV}
              className="w-full p-4 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-left flex items-center justify-between group transition-all"
            >
              <div className="flex items-center space-x-3">
                <Table className="w-5 h-5 text-emerald-400" />
                <div>
                  <span className="font-bold text-xs text-white block">Download CSV Spreadsheet</span>
                  <span className="text-[11px] text-slate-400">Perfect for Google Sheets, Excel, or Notion import</span>
                </div>
              </div>
              <Download className="w-4 h-4 text-slate-400 group-hover:text-emerald-400" />
            </button>

            {/* Markdown File Export Button */}
            <button
              onClick={handleDownloadMarkdown}
              className="w-full p-4 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-left flex items-center justify-between group transition-all"
            >
              <div className="flex items-center space-x-3">
                <FileText className="w-5 h-5 text-indigo-400" />
                <div>
                  <span className="font-bold text-xs text-white block">Download Markdown (.md) Brief</span>
                  <span className="text-[11px] text-slate-400">Complete formatted document for client presentations</span>
                </div>
              </div>
              <Download className="w-4 h-4 text-slate-400 group-hover:text-indigo-400" />
            </button>

            {/* Copy Markdown Text Button */}
            <button
              onClick={handleCopyMarkdown}
              className="w-full p-4 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-left flex items-center justify-between group transition-all"
            >
              <div className="flex items-center space-x-3">
                <Copy className="w-5 h-5 text-purple-400" />
                <div>
                  <span className="font-bold text-xs text-white block">Copy Raw Markdown Brief</span>
                  <span className="text-[11px] text-slate-400">Copy formatted text directly to clipboard</span>
                </div>
              </div>
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-400" />}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs rounded-xl"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
