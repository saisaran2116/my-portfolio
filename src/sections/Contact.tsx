'use client'

import { SiGithub, SiX, SiDribbble } from '@icons-pack/react-simple-icons'
import { Button } from '@/components/ui/button'
import { TypographyH1, TypographyP, TypographyCaption } from '@/components/Typography'

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 md:py-32 lg:py-48 px-8 md:px-16 lg:px-24 overflow-hidden">
      {/* Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0">
        <span className="text-[20rem] md:text-[30rem] lg:text-[40rem] font-black text-primary/5 select-none leading-none">
          HELLO
        </span>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <TypographyH1 className="uppercase">
              Let&apos;s <br />
              Connect
            </TypographyH1>
            <TypographyP className="text-xl">
              Always looking for new challenges and creative collaborations. 
              Drop me a line or find me on social media.
            </TypographyP>
            <div className="flex gap-4">
              {[
                { icon: SiGithub, href: '#' },
                { icon: SiX, href: '#' },
                { icon: SiDribbble, href: '#' }
              ].map((social, i) => (
                <a 
                  key={i}
                  href={social.href} 
                  className="p-3 bg-white/5 border border-white/10 rounded-full hover:bg-primary hover:text-primary-foreground transition-all flex items-center justify-center"
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="bg-foreground text-background p-8 md:p-12 cut-corner shadow-2xl space-y-8">
            <div className="space-y-2">
              <TypographyCaption className="text-background/60">EMAIL</TypographyCaption>
              <a 
                href="mailto:hello@example.com" 
                className="block text-2xl md:text-3xl font-serif font-black hover:italic transition-all"
              >
                hello@portfolio.com
              </a>
            </div>
            
            <div className="space-y-2">
              <TypographyCaption className="text-background/60">LOCATION</TypographyCaption>
              <p className="text-xl font-bold">Berlin, Germany</p>
            </div>

            <Button 
              variant="outline" 
              className="w-full border-background hover:bg-background hover:text-foreground text-lg h-14"
            >
              DOWNLOAD CV
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
