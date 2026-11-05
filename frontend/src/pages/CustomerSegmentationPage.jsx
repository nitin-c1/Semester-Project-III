import React, { useState, useMemo } from 'react';
import SegmentationUploader from '@/components/segmentation/SegmentationUploader';
import SegmentationKpiCards from '@/components/segmentation/SegmentationKpiCards';
import AgeSegmentationSection from '@/components/segmentation/AgeSegmentationSection';
import GenderSegmentationSection from '@/components/segmentation/GenderSegmentationSection';
import AreaSegmentationSection from '@/components/segmentation/AreaSegmentationSection';
import CrossTabInsightsSection from '@/components/segmentation/CrossTabInsightsSection';
import AiInsightsCard from '@/components/segmentation/AiInsightsCard';
import SegmentedCustomersTable from '@/components/segmentation/SegmentedCustomersTable';
import { computeSegmentationMetrics } from '@/utils/segmentationAnalytics';
import { Sparkles, PieChart, FileSpreadsheet, Upload, Users, MapPin, HeartHandshake } from 'lucide-react';
import { toast } from '@/store/useToastStore';

export default function CustomerSegmentationPage() {
  const [customers, setCustomers] = useState([]);
  const [currentFileInfo, setCurrentFileInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  // Cross-filter selections
  const [selectedAgeGroup, setSelectedAgeGroup] = useState(null);
  const [selectedGender, setSelectedGender] = useState(null);
  const [selectedArea, setSelectedArea] = useState(null);
  const [selectedPersona, setSelectedPersona] = useState(null);

  // Compute analytics based on customers
  const metrics = useMemo(() => {
    return computeSegmentationMetrics(customers);
  }, [customers]);

  // Handle uploaded data from Excel/CSV
  const handleDataLoaded = (parsedCustomers, fileInfo) => {
    setCustomers(parsedCustomers);
    setCurrentFileInfo(fileInfo);
    // Reset filters for new dataset
    setSelectedAgeGroup(null);
    setSelectedGender(null);
    setSelectedArea(null);
    setSelectedPersona(null);
  };

  // Reset all active filters
  const handleResetFilters = () => {
    setSelectedAgeGroup(null);
    setSelectedGender(null);
    setSelectedArea(null);
    setSelectedPersona(null);
    toast.info('All demographic filters reset');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12">
      {/* Page Title & Hero Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-[#111319] p-6 md:p-7 rounded-2xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-xs">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-[11px] font-mono uppercase tracking-wider mb-1 border border-zinc-200 dark:border-zinc-700/60">
            <Sparkles className="w-3 h-3 text-indigo-500" /> Demographics & Cohort Analyzer
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-zinc-950 dark:text-white tracking-tight">
            Customer Segmentation Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-3xl font-normal leading-relaxed">
            Upload your customer Excel sheet (<code className="text-xs bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 rounded font-mono">.xlsx</code>, <code className="text-xs bg-zinc-100 dark:bg-zinc-800 px-1 py-0.5 rounded font-mono">.csv</code>) to explore cohorts across <strong className="text-zinc-900 dark:text-zinc-200 font-medium">Age brackets</strong>, <strong className="text-zinc-900 dark:text-zinc-200 font-medium">Gender split</strong>, and <strong className="text-zinc-900 dark:text-zinc-200 font-medium">Geographic Areas</strong>.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="text-right hidden sm:block">
            <div className="text-[11px] text-zinc-400 font-medium">Dataset Status</div>
            <div className="text-xs font-semibold text-zinc-800 dark:text-zinc-200 font-mono">
              {customers.length > 0 ? `${customers.length} Loaded` : 'Awaiting File'}
            </div>
          </div>
          <div className="w-10 h-10 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 flex items-center justify-center font-bold border border-zinc-200 dark:border-zinc-700 shadow-xs">
            <PieChart className="w-5 h-5 text-indigo-500" />
          </div>
        </div>
      </div>

      {/* 1. Excel / CSV File Uploader */}
      <SegmentationUploader
        onDataLoaded={handleDataLoaded}
        currentFileInfo={currentFileInfo}
        isLoading={isLoading}
        setIsLoading={setIsLoading}
      />

      {/* Conditional Dashboard Display */}
      {customers.length === 0 ? (
        <div className="bg-white dark:bg-[#111319] rounded-2xl p-10 border border-zinc-200/80 dark:border-zinc-800/80 text-center shadow-xs space-y-4">
          <div className="w-12 h-12 rounded-xl bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 flex items-center justify-center mx-auto border border-zinc-200/60 dark:border-zinc-700/60">
            <FileSpreadsheet className="w-6 h-6 text-indigo-500" />
          </div>
          <div className="max-w-md mx-auto space-y-1">
            <h3 className="text-base font-semibold text-zinc-900 dark:text-white">
              Awaiting Customer Excel Dataset
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Upload your customer file (<strong className="font-semibold text-zinc-800 dark:text-zinc-200">.xlsx</strong>, <strong className="font-semibold text-zinc-800 dark:text-zinc-200">.xls</strong>, or <strong className="font-semibold text-zinc-800 dark:text-zinc-200">.csv</strong>) above to calculate cohorts.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto pt-4 border-t border-zinc-100 dark:border-zinc-800 text-left">
            <div className="p-3 rounded-xl bg-zinc-50/60 dark:bg-zinc-800/40 border border-zinc-200/60 dark:border-zinc-700/60">
              <div className="flex items-center gap-1.5 text-zinc-800 dark:text-zinc-200 font-semibold text-xs">
                <Users className="w-3.5 h-3.5 text-indigo-500" />
                <span>Age Brackets</span>
              </div>
              <p className="text-[11px] text-zinc-400 mt-0.5">18-24, 25-34, 35-44, 45-54, 55+</p>
            </div>

            <div className="p-3 rounded-xl bg-zinc-50/60 dark:bg-zinc-800/40 border border-zinc-200/60 dark:border-zinc-700/60">
              <div className="flex items-center gap-1.5 text-zinc-800 dark:text-zinc-200 font-semibold text-xs">
                <HeartHandshake className="w-3.5 h-3.5 text-rose-500" />
                <span>Gender Ratio</span>
              </div>
              <p className="text-[11px] text-zinc-400 mt-0.5">Female, Male & Non-Binary</p>
            </div>

            <div className="p-3 rounded-xl bg-zinc-50/60 dark:bg-zinc-800/40 border border-zinc-200/60 dark:border-zinc-700/60">
              <div className="flex items-center gap-1.5 text-zinc-800 dark:text-zinc-200 font-semibold text-xs">
                <MapPin className="w-3.5 h-3.5 text-teal-500" />
                <span>Geographic Areas</span>
              </div>
              <p className="text-[11px] text-zinc-400 mt-0.5">City & district density ranking</p>
            </div>

            <div className="p-3 rounded-xl bg-zinc-50/60 dark:bg-zinc-800/40 border border-zinc-200/60 dark:border-zinc-700/60">
              <div className="flex items-center gap-1.5 text-zinc-800 dark:text-zinc-200 font-semibold text-xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Spend Power</span>
              </div>
              <p className="text-[11px] text-zinc-400 mt-0.5">LTV & behavioral persona tags</p>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* 2. Top-Level KPI Metric Cards */}
          <SegmentationKpiCards metrics={metrics} />

          {/* 3. AI Insights & Strategic Recommendations */}
          <AiInsightsCard
            insights={metrics.aiInsights}
            onFilterCohort={(type, val) => {
              if (type === 'age') setSelectedAgeGroup(val);
              if (type === 'gender') setSelectedGender(val);
              if (type === 'area') setSelectedArea(val);
            }}
          />

          {/* 4. Age & Gender Breakdown Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8">
              <AgeSegmentationSection
                ageStats={metrics.ageStats}
                selectedAgeGroup={selectedAgeGroup}
                onSelectAgeGroup={setSelectedAgeGroup}
              />
            </div>
            <div className="lg:col-span-4">
              <GenderSegmentationSection
                genderStats={metrics.genderStats}
                selectedGender={selectedGender}
                onSelectGender={setSelectedGender}
              />
            </div>
          </div>

          {/* 5. Geographic Area Distribution */}
          <AreaSegmentationSection
            areaStats={metrics.areaStats}
            selectedArea={selectedArea}
            onSelectArea={setSelectedArea}
          />

          {/* 6. Cross Tab (Age x Gender) & Personas */}
          <CrossTabInsightsSection
            crossTabData={metrics.crossTabAgeGender}
            personaStats={metrics.personaStats}
            selectedPersona={selectedPersona}
            onSelectPersona={setSelectedPersona}
          />

          {/* 7. Detailed Segmented Customer Directory & Actions */}
          <SegmentedCustomersTable
            customers={customers}
            selectedAgeGroup={selectedAgeGroup}
            selectedGender={selectedGender}
            selectedArea={selectedArea}
            selectedPersona={selectedPersona}
            onResetFilters={handleResetFilters}
          />
        </>
      )}
    </div>
  );
}
