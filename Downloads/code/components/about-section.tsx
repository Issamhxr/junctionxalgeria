import { Award, Target, Heart } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-32 bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
            {/* Image */}
            <div className="relative">
              <div className="aspect-[4/5] relative rounded-lg overflow-hidden bg-gray-900">
                {/* use existing, simpler filename to avoid url-encoding issues */}
                <img src="/images/design-mode/Capture.png" alt="Professional Coach" className="w-full h-full object-cover object-center" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              {/* large-screen floating badge */}
              <div className="hidden lg:flex absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-5 rounded-lg shadow-xl items-center">
                <div className="text-3xl font-bold">5+</div>
                <div className="ml-3 text-sm font-medium">Years Pro</div>
              </div>
            </div>

          {/* Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-balance">
                About <span className="text-primary">AMIN</span>
              </h2>
              <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                Based in Spain with over 5 years of professional experience, I specialize in transforming lives through
                the powerful combination of calisthenics, bodybuilding, and natural nutrition.
              </p>
              <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
                My approach goes beyond physical training—it's about building mental resilience, developing sustainable
                habits, and unlocking your true potential. I believe in the power of bodyweight training, strategic
                nutrition (including the incredible benefits of dates), and personalized coaching to help you achieve
                lasting results.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6 pt-6">
            {/* small-screen badge (inline) */}
            <div className="flex lg:hidden mt-4 items-center gap-3 bg-primary text-primary-foreground p-3 rounded-lg shadow">
              <div className="text-2xl font-bold">5+</div>
              <div className="text-sm font-medium">Years Pro</div>
            </div>

              <div className="space-y-2">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Award className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold">Certified Expert</h3>
                <p className="text-sm text-muted-foreground">Professional training in multiple disciplines</p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Target className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold">Results-Driven</h3>
                <p className="text-sm text-muted-foreground">Personalized plans for your goals</p>
              </div>
              <div className="space-y-2">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Heart className="text-primary" size={24} />
                </div>
                <h3 className="font-semibold">Holistic Approach</h3>
                <p className="text-sm text-muted-foreground">Mind, body, and nutrition balance</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
