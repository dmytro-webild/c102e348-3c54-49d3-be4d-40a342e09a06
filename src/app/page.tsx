"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleCentered from "@/components/navbar/NavbarStyleCentered/NavbarStyleCentered";
import HeroCarouselLogo from "@/components/sections/hero/heroCarouselLogo/HeroCarouselLogo";
import MetricSplitMediaAbout from "@/components/sections/about/MetricSplitMediaAbout";
import ProductCardTwo from "@/components/sections/product/ProductCardTwo";
import FeatureCardTwentyFour from "@/components/sections/feature/FeatureCardTwentyFour";
import TestimonialCardThirteen from "@/components/sections/testimonial/TestimonialCardThirteen";
import SocialProofOne from "@/components/sections/socialProof/SocialProofOne";
import ContactFaq from "@/components/sections/contact/ContactFaq";
import FooterSimple from "@/components/sections/footer/FooterSimple";
import { Star, Home, Sparkles, Phone } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="elastic-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="small"
      sizing="largeSmall"
      background="fluid"
      cardStyle="gradient-bordered"
      primaryButtonStyle="flat"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleCentered
          navItems={[
            { name: "Home", id: "hero" },
            { name: "About", id: "about" },
            { name: "Rooms", id: "product" },
            { name: "Amenities", id: "feature" },
            { name: "Contact", id: "contact" },
          ]}
          button={{ text: "Call Now to Book", href: "contact" }}
          brandName="The Meera"
        />
      </div>

      <div id="hero" data-section="hero" className="w-full min-h-screen">
        <HeroCarouselLogo
          logoText="THE MEERA"
          description="Comfortable Stay in Raebareli – Welcome Home. Book your perfect room at Hotel The Meera, conveniently located near ITI Cross with premium amenities, event spaces, and trusted hospitality. Verified 4.6★ rating from hundreds of satisfied guests."
          buttons={[
            { text: "Call Now to Book", href: "contact" },
            { text: "Check Availability", href: "contact" },
          ]}
          slides={[
            {
              imageSrc: "http://img.b2bpic.net/free-photo/modern-styled-small-entryway_23-2150712925.jpg",              imageAlt: "Hotel The Meera elegant lobby with warm lighting"},
            {
              imageSrc: "http://img.b2bpic.net/free-photo/pillow-bed_1203-9643.jpg",              imageAlt: "Luxurious deluxe room with premium bedding"},
            {
              imageSrc: "http://img.b2bpic.net/free-psd/classic-ballroom-award-ceremony-generative-ai_587448-2237.jpg",              imageAlt: "Spacious event hall decorated for wedding celebration"},
          ]}
          autoplayDelay={4000}
          showDimOverlay={true}
        />
      </div>

      <div id="about" data-section="about" className="py-12 md:py-20">
        <MetricSplitMediaAbout
          tag="About Hotel The Meera"
          tagIcon={Star}
          title="Your Trusted Home Away From Home in Raebareli"
          description="Hotel The Meera offers premium hospitality with a 4.6-star rating from hundreds of satisfied guests. Strategically located near ITI Cross, National Highway, and Raebareli railway station, we cater to leisure travelers, families, business professionals, and wedding celebrations. Our commitment to cleanliness, convenience, and exceptional service makes us the preferred choice for all occasions."
          metrics={[
            { value: "4.6★", title: "Guest Rating - 500+ Reviews" },
            { value: "15+", title: "Years of Hospitality Excellence" },
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/modern-office-buildings-city_23-2148836817.jpg"
          imageAlt="Hotel The Meera building exterior view"
          useInvertedBackground={false}
          mediaAnimation="slide-up"
          metricsAnimation="slide-up"
        />
      </div>

      <div id="product" data-section="product" className="py-12 md:py-20">
        <ProductCardTwo
          title="Our Room Types"
          description="Choose from our carefully curated room options, each designed for comfort and convenience. Book directly for best rates."
          tag="Rooms & Suites"
          tagIcon={Home}
          products={[
            {
              id: "1",              brand: "Hotel The Meera",              name: "Deluxe Room",              price: "₹2,500 - ₹3,500",              rating: 5,
              reviewCount: "245",              imageSrc: "http://img.b2bpic.net/free-photo/white-pillow-bed_74190-3602.jpg",              imageAlt: "Comfortable deluxe room with modern amenities"},
            {
              id: "2",              brand: "Hotel The Meera",              name: "Super Deluxe Room",              price: "₹4,000 - ₹5,500",              rating: 5,
              reviewCount: "189",              imageSrc: "http://img.b2bpic.net/free-photo/young-beautiful-woman-sitting-bed-hotel-stylish-evening-dress-sensual-mood-talking-phone-smiling-flirty-looking-sexy_285396-6168.jpg",              imageAlt: "Luxurious super deluxe room with premium furnishings"},
            {
              id: "3",              brand: "Hotel The Meera",              name: "Family Suite",              price: "₹5,000 - ₹7,000",              rating: 5,
              reviewCount: "156",              imageSrc: "http://img.b2bpic.net/free-photo/full-shot-plus-size-woman-working-hotel_23-2150754734.jpg",              imageAlt: "Spacious family suite with living area"},
          ]}
          gridVariant="three-columns-all-equal-width"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Book Your Room", href: "contact" }]}
        />
      </div>

      <div id="feature" data-section="feature" className="py-12 md:py-20">
        <FeatureCardTwentyFour
          title="Premium Amenities & Facilities"
          description="Experience world-class hospitality with our comprehensive range of amenities designed for your comfort and convenience."
          tag="What We Offer"
          tagIcon={Sparkles}
          features={[
            {
              id: "1",              title: "High-Speed WiFi & Entertainment",              author: "Guest Experience",              description: "Stay connected with complimentary high-speed WiFi throughout the property. Smart TVs in every room with streaming services for your entertainment.",              tags: ["WiFi", "Entertainment", "Tech"],
              imageSrc: "http://img.b2bpic.net/free-photo/gamer-using-joystick-playing-video-games-console-sitting-couch-living-room-excited-determined-woman-using-controller-gamepad-keypad-playstation-gaming-having-fun-winning-electronic-game_482257-14376.jpg",              imageAlt: "hotel room with smart tv entertainment"},
            {
              id: "2",              title: "24/7 Parking & Highway Access",              author: "Guest Convenience",              description: "Complimentary secure parking for all guests. Direct access to National Highway for seamless travel to railway station and city centers.",              tags: ["Parking", "Location", "Access"],
              imageSrc: "http://img.b2bpic.net/free-photo/full-car-parking-lot-mall_1268-14318.jpg",              imageAlt: "hotel parking lot secure covered space"},
            {
              id: "3",              title: "Event Spaces & Catering",              author: "Corporate & Weddings",              description: "Versatile event halls with in-house catering for weddings, conferences, and celebrations. Professional event coordination team available.",              tags: ["Events", "Catering", "Weddings"],
              imageSrc: "http://img.b2bpic.net/free-photo/beautiful-wedding-table-assortment-outside_23-2149617113.jpg",              imageAlt: "event hall spacious ballroom decorated setup"},
            {
              id: "4",              title: "Restaurant & Room Service",              author: "Dining Experience",              description: "On-site restaurant serving multi-cuisine meals. 24-hour room service with fresh, delicious dining options.",              tags: ["Food", "Service", "Dining"],
              imageSrc: "http://img.b2bpic.net/free-photo/fashionable-african-american-woman-black-cap-chilling-cozy-cafe_627829-5870.jpg",              imageAlt: "hotel restaurant dining area elegant ambiance"},
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={true}
        />
      </div>

      <div id="testimonial" data-section="testimonial" className="py-12 md:py-20">
        <TestimonialCardThirteen
          title="What Our Guests Say"
          description="Hear from travelers, business professionals, and event hosts who trust Hotel The Meera for their stay."
          tag="Guest Reviews"
          testimonials={[
            {
              id: "1",              name: "Rajesh Kumar",              handle: "@rajesh_k",              testimonial: "Outstanding stay! The rooms are immaculate, staff is incredibly courteous, and the location near highway makes travel so convenient. Highly recommend for business trips.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/businessman-black-suit-with-tie-posing-positive_114579-18978.jpg",              imageAlt: "professional business man portrait headshot"},
            {
              id: "2",              name: "Priya Sharma",              handle: "@priya_sharma",              testimonial: "Perfect for our family vacation! Clean rooms, delicious food, and the kids loved the spacious family suite. The team went above and beyond to make us comfortable.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/two-happy-female-workers-cafe_1262-12566.jpg",              imageAlt: "professional woman portrait smile headshot"},
            {
              id: "3",              name: "Amit Patel",              handle: "@amit_events",              testimonial: "We hosted our wedding reception here and everything was flawless. The event hall is beautiful, catering was excellent, and the team managed every detail perfectly.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/group-four-south-asian-men-s-posed-business-meeting-cafe-indians-work-with-laptops-together-using-various-gadgets-having-conversation-indian-man-with-mobile-phone_627829-5227.jpg",              imageAlt: "professional male portrait business photo"},
            {
              id: "4",              name: "Deepa Singh",              handle: "@deepa_travel",              testimonial: "Great value for money! The amenities are premium, rooms are spotlessly clean, and the staff provides excellent service. Will definitely return on my next visit to Raebareli.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/my-big-dream-is-working-big-company_329181-11421.jpg",              imageAlt: "woman professional portrait smiling headshot"},
            {
              id: "5",              name: "Vikas Verma",              handle: "@vikas_business",              testimonial: "Business hotels should be like this. Fast WiFi, quiet rooms, professional staff, and easy parking. Everything I need for productive work trips.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/solar-panels-industry-technician-high-tech-factory-inspection-quality-control-production_482257-132256.jpg",              imageAlt: "professional man business portrait headshot"},
            {
              id: "6",              name: "Neha Gupta",              handle: "@neha_explorer",              testimonial: "Excellent location, excellent service, excellent price! The railway station is nearby, and the staff helped arrange local transportation. Highly satisfied.",              rating: 5,
              imageSrc: "http://img.b2bpic.net/free-photo/portrait-smart-brunette-glasses-street-with-interesting-architecture-background_613910-14022.jpg",              imageAlt: "woman professional portrait business headshot"},
          ]}
          showRating={true}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="socialproof" data-section="socialproof" className="py-12 md:py-20">
        <SocialProofOne
          title="Trusted By Travelers Across Categories"
          description="From leisure families to corporate groups, from wedding celebrations to business professionals – Hotel The Meera is the trusted choice."
          tag="Social Proof"
          textboxLayout="default"
          useInvertedBackground={false}
          names={[
            "Business Professionals",            "Leisure Travelers",            "Wedding Groups",            "Corporate Events",            "Family Vacations",            "Railway Visitors",            "Highway Commuters",            "Event Planners"]}
          speed={40}
          showCard={true}
        />
      </div>

      <div id="contact" data-section="contact" className="py-12 md:py-20">
        <ContactFaq
          faqs={[
            {
              id: "1",              title: "How do I make a reservation?",              content: "You can book directly by calling our 24/7 reservation team at the number above, using our online booking form, or via WhatsApp. We also offer instant booking confirmation with competitive rates."},
            {
              id: "2",              title: "What is your cancellation policy?",              content: "Standard cancellations are free up to 48 hours before check-in. For group bookings and events, we offer flexible cancellation policies. Contact our team to discuss your specific needs."},
            {
              id: "3",              title: "Do you offer group or corporate rates?",              content: "Yes! We provide special rates for corporate groups, wedding parties, and large family gatherings. Call our group booking team for customized packages and available dates."},
            {
              id: "4",              title: "What amenities are included in room rates?",              content: "All rooms include complimentary WiFi, parking, breakfast, and access to our restaurant. Premium rooms offer additional amenities. Check our rates page for detailed inclusions."},
            {
              id: "5",              title: "Can I host my wedding or event here?",              content: "Absolutely! Our event halls accommodate 50-500+ guests with full catering, décor, and coordination services. Contact our events manager to plan your special day."},
            {
              id: "6",              title: "How far is the railway station?",              content: "Raebareli railway station is just 8 km away, approximately 15-20 minutes by car. We can arrange airport/station transfers on request."}
          ]}
          ctaTitle="Ready to Book Your Stay?"
          ctaDescription="Contact us today for instant booking, event inquiries, or special group rates. Our team is available 24/7."
          ctaButton={{ text: "Call Now", href: "tel:+919876543210" }}
          ctaIcon={Phone}
          useInvertedBackground={true}
          animationType="slide-up"
        />
      </div>

      <div id="footer" data-section="footer" className="w-full">
        <FooterSimple
          columns={[
            {
              title: "Hotel",              items: [
                { label: "About Us", href: "#about" },
                { label: "Room Types", href: "#product" },
                { label: "Amenities", href: "#feature" },
                { label: "Gallery", href: "#" },
              ],
            },
            {
              title: "Services",              items: [
                { label: "Rooms & Suites", href: "#product" },
                { label: "Event Spaces", href: "#contact" },
                { label: "Catering", href: "#contact" },
                { label: "Restaurant", href: "#" },
              ],
            },
            {
              title: "Contact",              items: [
                { label: "Call Us", href: "tel:+919876543210" },
                { label: "WhatsApp", href: "https://wa.me/919876543210" },
                { label: "Email", href: "mailto:info@hotelmeera.com" },
                { label: "Address", href: "#" },
              ],
            },
            {
              title: "Legal",              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms & Conditions", href: "#" },
                { label: "Cancellation Policy", href: "#" },
                { label: "Sitemap", href: "#" },
              ],
            },
          ]}
          bottomLeftText="© 2025 Hotel The Meera. All rights reserved."
          bottomRightText="Premium Hospitality in Raebareli"
        />
      </div>
    </ThemeProvider>
  );
}
