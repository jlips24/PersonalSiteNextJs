'use client'

import { useEffect } from 'react'

/**
 * Progressively enhance below-the-fold content with a one-time entrance.
 * Server-rendered content stays visible if JavaScript or motion is unavailable.
 */
export default function ScrollReveal() {
    useEffect(() => {
        if (typeof IntersectionObserver === 'undefined') return

        const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
        const elements = Array.from(document.querySelectorAll<HTMLElement>(
            '#main-content .experience-section .section-heading, ' +
            '#main-content .career-card, ' +
            '#main-content .elsewhere-section .section-heading, ' +
            '#main-content .elsewhere-card'
        ))
        const completed = new Set<Element>()
        const pending = new Set<Element>()
        let observer: IntersectionObserver | undefined

        function reveal(element: Element, animate: boolean) {
            pending.delete(element)
            completed.add(element)
            observer?.unobserve(element)
            element.classList.remove('portfolio-reveal-pending')
            if (animate && !motion.matches) {
                element.classList.add('portfolio-reveal-enter')
            }
        }

        function showOnFocus(event: FocusEvent) {
            const element = event.currentTarget
            if (element instanceof Element && pending.has(element)) {
                reveal(element, false)
            }
        }

        function reset() {
            observer?.disconnect()
            pending.clear()
            elements.forEach(element => {
                element.classList.remove('portfolio-reveal-pending', 'portfolio-reveal-enter')
                element.removeEventListener('focusin', showOnFocus)
            })
        }

        function setup() {
            reset()
            if (motion.matches) return

            observer = new IntersectionObserver(entries => {
                for (const entry of entries) {
                    if (entry.isIntersecting && pending.has(entry.target)) {
                        reveal(entry.target, true)
                    }
                }
            }, { rootMargin: '0px 0px -6% 0px', threshold: 0 })

            for (const element of elements) {
                if (completed.has(element)) continue
                // Never hide content that is already visible when hydration finishes.
                if (element.getBoundingClientRect().top < window.innerHeight) {
                    completed.add(element)
                    continue
                }

                pending.add(element)
                observer.observe(element)
                element.addEventListener('focusin', showOnFocus)
                element.classList.add('portfolio-reveal-pending')
            }
        }

        setup()
        motion.addEventListener('change', setup)

        return () => {
            motion.removeEventListener('change', setup)
            reset()
        }
    }, [])

    return null
}
