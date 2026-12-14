
import React, { useState, useEffect } from 'react';
import { keepPreviousData, useQueryClient, useMutation, useQuery } from '@tanstack/react-query';
import {
  getHolidayHomePageData,
  updateHolidayHomeSection,
  createApartment,
  updateApartment,
  deleteApartment,
} from '../../http';
import { enqueueSnackbar } from 'notistack';
import LoadingSpinner from '../LoadingComponents';
import ErrorDisplay from '../ErrorComponent';
import HeroSectionForm from './holidayHomeComponent/HeroSectionForm';
import ListingsCopyForm from './holidayHomeComponent/ListingscopyForm';
import ApartmentsGrid from './holidayHomeComponent/ApartmentsGrid';
import AddApartmentModal from './holidayHomeComponent/Addapartmentmodal';

// Matches the Dashboard sidebar's section keys exactly.
const SECTION_TABS = [
  { key: 'heroSection', label: 'Hero' },
  { key: 'listingsSection', label: 'Listings' },
];

const HolidayHome = ({ activeSection }) => {
  const [visibleSection, setVisibleSection] = useState('heroSection');
  const [heroForm, setHeroForm] = useState({ eyebrow: '', title: '', subheading: '', images: [] });
  const [listingsForm, setListingsForm] = useState({ badge: '', heading: '', subheading: '' });
  const [editingApartmentId, setEditingApartmentId] = useState(null);
  const [draftApartment, setDraftApartment] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const queryClient = useQueryClient();

  const { data: resData, isLoading, isError } = useQuery({
    queryKey: ['holiday-home'],
    queryFn: getHolidayHomePageData,
    placeholderData: keepPreviousData,
  });

  const pageData = resData?.data?.data;
  // listingsSection.apartments arrives already populated with full
  // Apartment documents — the GET route does .populate() server-side.
  const apartments = pageData?.listingsSection?.apartments || [];

  useEffect(() => {
    if (pageData?.heroSection) {
      setHeroForm({
        eyebrow: pageData.heroSection.eyebrow || '',
        title: pageData.heroSection.title || '',
        subheading: pageData.heroSection.subheading || '',
        images: pageData.heroSection.images || [],
      });
    }
    if (pageData?.listingsSection) {
      setListingsForm({
        badge: pageData.listingsSection.badge || '',
        heading: pageData.listingsSection.heading || '',
        subheading: pageData.listingsSection.subheading || '',
      });
    }
  }, [pageData]);

  // Dashboard sidebar section keys match these tab keys exactly.
  useEffect(() => {
    if (SECTION_TABS.some((t) => t.key === activeSection)) {
      setVisibleSection(activeSection);
    }
  }, [activeSection]);

  const sectionMutation = useMutation({
    mutationFn: ({ sectionName, data }) => updateHolidayHomeSection(pageData?._id, sectionName, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['holiday-home'] });
      enqueueSnackbar('Saved successfully!', { variant: 'success' });
    },
    onError: (error) => {
      enqueueSnackbar('Failed to save: ' + error.message, { variant: 'error' });
    },
  });

  const createMutation = useMutation({
    mutationFn: createApartment,
    onSuccess: () => {
      // Backend auto-links new apartments to this page on creation, so a
      // refetch is all that's needed to see it appear below.
      queryClient.invalidateQueries({ queryKey: ['holiday-home'] });
      enqueueSnackbar('Apartment created!', { variant: 'success' });
      setIsAddModalOpen(false);
    },
    onError: (error) => {
      enqueueSnackbar('Failed to create apartment: ' + error.message, { variant: 'error' });
    },
  });

  const updateApartmentMutation = useMutation({
    mutationFn: ({ id, data }) => updateApartment(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['holiday-home'] });
      enqueueSnackbar('Apartment updated!', { variant: 'success' });
      setEditingApartmentId(null);
      setDraftApartment(null);
    },
    onError: (error) => {
      enqueueSnackbar('Failed to update apartment: ' + error.message, { variant: 'error' });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteApartment,
    onSuccess: () => {
      // Backend also pulls the deleted apartment out of this page's
      // listingsSection.apartments — a refetch reflects that automatically.
      queryClient.invalidateQueries({ queryKey: ['holiday-home'] });
      enqueueSnackbar('Apartment deleted', { variant: 'info' });
    },
    onError: (error) => {
      enqueueSnackbar('Failed to delete: ' + error.message, { variant: 'error' });
    },
  });

  const handleSaveHero = () => {
    if (!pageData?._id) return;
    sectionMutation.mutate({ sectionName: 'heroSection', data: heroForm });
  };

  // The section PATCH route replaces the whole section object, so the
  // apartments array must be included here too — otherwise saving the
  // listings copy would wipe out every linked apartment.
  const handleSaveListingsCopy = () => {
    if (!pageData?._id) return;
    sectionMutation.mutate({
      sectionName: 'listingsSection',
      data: { ...listingsForm, apartments: apartments.map((a) => a._id) },
    });
  };

  const startEditApartment = (apartment) => {
    setEditingApartmentId(apartment._id);
    setDraftApartment({ ...apartment });
  };

  const cancelEditApartment = () => {
    setEditingApartmentId(null);
    setDraftApartment(null);
  };

  const handleDraftChange = (field, value) => {
    setDraftApartment((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveApartment = () => {
    if (!draftApartment?._id) return;
    updateApartmentMutation.mutate({ id: draftApartment._id, data: draftApartment });
  };

  const handleDeleteApartment = (id) => {
    if (window.confirm('Delete this apartment? This cannot be undone.')) {
      deleteMutation.mutate(id);
    }
  };

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorDisplay />;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <header className="bg-white shadow sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-gray-900">Holiday Home Management</h1>
        </div>
        <div className="border-b border-gray-200 w-[80%] mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex overflow-x-auto py-2 sm:py-0 space-x-4 sm:space-x-8">
            {SECTION_TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setVisibleSection(tab.key)}
                className={`whitespace-nowrap py-3 sm:py-4 px-1 border-b-2 font-medium text-sm ${
                  visibleSection === tab.key
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {visibleSection === 'heroSection' && (
          <HeroSectionForm
            heroForm={heroForm}
            setHeroForm={setHeroForm}
            onSave={handleSaveHero}
            isSaving={sectionMutation.isPending}
          />
        )}

        {visibleSection === 'listingsSection' && (
          <div className="space-y-8">
            <ListingsCopyForm
              listingsForm={listingsForm}
              setListingsForm={setListingsForm}
              onSave={handleSaveListingsCopy}
              isSaving={sectionMutation.isPending}
            />

            <ApartmentsGrid
              apartments={apartments}
              editingApartmentId={editingApartmentId}
              draftApartment={draftApartment}
              onAddClick={() => setIsAddModalOpen(true)}
              onEdit={startEditApartment}
              onCancel={cancelEditApartment}
              onSave={handleSaveApartment}
              onDelete={handleDeleteApartment}
              onChange={handleDraftChange}
              onImagesChange={(images) => handleDraftChange('images', images)}
              isSaving={updateApartmentMutation.isPending}
            />
          </div>
        )}
      </main>

      <AddApartmentModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={(data) => createMutation.mutate(data)}
        isSaving={createMutation.isPending}
      />
    </div>
  );
};

export default HolidayHome;