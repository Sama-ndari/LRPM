import { motion } from 'framer-motion';
import { Send, CheckCircle, HandHeart } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import { useFormValidation } from '@/hooks/useFormValidation';
import { fadeInUp } from '@/lib/animations';

/**
 * Prayer request section with a validated form.
 * Logic is separated into the useFormValidation hook (SOLID / SRP).
 */
export default function PrayerRequest() {
  const { values, errors, isSubmitting, isSuccess, handleChange, handleSubmit } =
    useFormValidation();

  return (
    <section
      id="prayer"
      className="relative overflow-hidden bg-mountain py-24 sm:py-32"
      aria-labelledby="prayer-heading"
    >
      {/* Decorative radial */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(ellipse at 70% 50%, rgba(212,175,55,0.1) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Requêtes de Prière"
          title="Partagez votre Requête"
          description="Vos fardeaux deviennent nos prières. Notre équipe d'intercesseurs prie fidèlement pour chaque requête reçue."
          light
        />

        <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-5">
          {/* Left — Encouragement */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col justify-center lg:col-span-2"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gold/15">
              <HandHeart className="h-8 w-8 text-gold" aria-hidden="true" />
            </div>
            <h3 className="mt-6 font-serif text-2xl font-semibold text-mist">
              &laquo; Déchargez-vous sur Lui de tous vos soucis, car Lui-même prend soin de vous. &raquo;
            </h3>
            <p className="mt-3 text-sm text-mist/50">— 1 Pierre 5:7</p>
            <div className="mt-8 space-y-4">
              {[
                'Confidentialité totale garantie',
                'Équipe de prière dédiée 24/7',
                'Suivi personnalisé si souhaité',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-mist/70">
                  <CheckCircle className="h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            {isSuccess ? (
              <div
                className="flex flex-col items-center justify-center rounded-2xl bg-white/5 p-12 text-center backdrop-blur-sm"
                role="status"
              >
                <CheckCircle className="mb-4 h-16 w-16 text-gold" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-semibold text-mist">
                  Requête Envoyée
                </h3>
                <p className="mt-2 text-mist/60">
                  Merci pour votre confiance. Notre équipe intercède déjà pour vous.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 rounded-2xl border border-mist/10 bg-white/5 p-8 backdrop-blur-sm"
                aria-label="Formulaire de requête de prière"
              >
                <Input
                  label="Votre Nom"
                  name="name"
                  type="text"
                  placeholder="Jean Dupont"
                  value={values.name}
                  onChange={handleChange}
                  error={errors.name}
                  autoComplete="name"
                  className="!bg-white/10 !text-mist !border-mist/20 placeholder:!text-mist/30"
                />
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  placeholder="jean@exemple.com"
                  value={values.email}
                  onChange={handleChange}
                  error={errors.email}
                  autoComplete="email"
                  className="!bg-white/10 !text-mist !border-mist/20 placeholder:!text-mist/30"
                />
                <Textarea
                  label="Votre Requête"
                  name="message"
                  placeholder="Partagez ce qui est sur votre coeur..."
                  value={values.message}
                  onChange={handleChange}
                  error={errors.message}
                  className="!bg-white/10 !text-mist !border-mist/20 placeholder:!text-mist/30"
                />
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-mountain-dark border-t-transparent" aria-hidden="true" />
                      Envoi en cours...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" aria-hidden="true" />
                      Envoyer ma Requête
                    </>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
