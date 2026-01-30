import {
    Navbar,
    Hero,
    Features,
    Testimonials,
    Pricing,
    Contact,
    Footer
} from "@/components/sections";
import {
    WhatsAppFloat,
    DisclaimerModal,
    StickyCallBar,
    CustomCursor,
    BookingModal
} from "@/components/features";

function App() {
    return (
        <main className="bg-[#030303] text-white relative selection:bg-[#C6A87C] selection:text-black">
            <div className="noise-bg" />
            
            <Navbar />
            <Hero />
            <Features />
            <Testimonials />
            <Pricing />
            <Contact />
            <Footer />

            {/* Floating Widgets */}
            <WhatsAppFloat />
            <StickyCallBar />
            <CustomCursor />
            <DisclaimerModal />
            
            {/* Hidden trigger for modal if needed programmatically, or used inside sections */}
            <div className="hidden">
                <BookingModal />
            </div>
        </main>
    );
}

export default App;