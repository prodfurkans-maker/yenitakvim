/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Calendar from './components/Calendar';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] py-12 px-4 selection:bg-blue-100 selection:text-blue-900">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 sm:text-5xl mb-4">
            Takvimim
          </h1>
          <p className="text-lg text-zinc-500 max-w-2xl mx-auto">
            Gününüzü planlayın, önemli anları kaçırmayın. Sade, hızlı ve modern takvim deneyimi.
          </p>
        </header>
        
        <main>
          <Calendar />
        </main>
        
        <footer className="mt-20 text-center text-zinc-400 text-sm">
          &copy; {new Date().getFullYear()} Takvimim Uygulaması. Tüm hakları saklıdır.
        </footer>
      </div>
    </div>
  );
}
