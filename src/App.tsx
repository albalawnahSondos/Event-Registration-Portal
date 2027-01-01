import EventDate from './Data/EventData.json';

import { Header } from './Features/Header/Component/header';
import { Speaker } from './Features/Speakers/Components/Speaker';
import { RegistrationSummary } from './Features/Registration/Components/RegistrationSummary';
import { AttendeeInfo } from './Features/Registration/Components/AttendeeInfo';
import { bookWorkshops } from './Data/eventStorage';
import { TicketSection } from './Features/Registration/Components/TicketSection';
import { WorkShopSection } from './Features/Registration/Components/WorkShopSection';
import { DietaryPreferenceSection } from './Features/Registration/Components/DietaryPreference';
import { TermsConsent } from './Features/Registration/Components/TermsConsent';
import { FormProvider, useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { vaildation, type FormValues } from './Features/Registration/Type/vaildation';
import { toast, Toaster } from 'sonner';
import { useRef } from 'react';
import './App.css';

const unavailable = 'Workshop availability has changed. Please update your selection.';

function App() {
  const form = useForm<FormValues>({
    resolver: zodResolver(vaildation),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      ticketType: '',
      workshops: [],
      dietary: 'No preference',
      dietaryDetails: '',
      acceptTerms: false,
    },
  });
  const lock = useRef(false);

  const onSubmit = async (data: FormValues) => {
    if (lock.current) return;
    lock.current = true;
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (!bookWorkshops(data.workshops)) {
        form.setError('workshops', { message: unavailable });
        toast.error(unavailable);
        return;
      }
      form.reset();
      toast.success('Registration completed successfully!');
    } finally {
      lock.current = false;
    }
  };

  return (
    <>
      <Header {...EventDate.event} />
      <div className="Feature-title">
        <h2>Featured Speakers</h2>
        <h3>{EventDate.speakers.length} Keynote Sessions</h3>
      </div>
      <section>
        <div className="cards">
          {EventDate.speakers.map((speaker) => (
            <Speaker key={speaker.id} {...speaker} />
          ))}
        </div>
      </section>

      <FormProvider {...form}>
        <form
          className="layout"
          noValidate
          onSubmit={(event) =>
            form.handleSubmit(onSubmit, (errors) => {
              if (errors.workshops) toast.error(unavailable);
            })(event)
          }
        >
          <div>
            <AttendeeInfo />
            <TicketSection />
            <WorkShopSection />
            <DietaryPreferenceSection />
            <TermsConsent />
          </div>
          <RegistrationSummary />
        </form>
      </FormProvider>

      <Toaster position="bottom-right" richColors />
    </>
  );
}

export default App;