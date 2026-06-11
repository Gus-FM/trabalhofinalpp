import HeroSection from '../components/home/HeroSection'
import CategoriesSection from '../components/home/CategoriesSection'
import { TrendingSection, BestOffersSection } from '../components/home/ProductSections'
import { StoresSection, NewsletterSection } from '../components/home/StoresAndNewsletter'

export default function HomePage() {
    return (
        <main>
            <HeroSection />
            <CategoriesSection />
            <TrendingSection />
            <BestOffersSection />
            <StoresSection />
            <NewsletterSection />
        </main>
    )
}
