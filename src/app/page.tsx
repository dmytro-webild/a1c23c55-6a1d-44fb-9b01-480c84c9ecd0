"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentySeven from '@/components/sections/feature/FeatureCardTwentySeven';
import FooterBaseReveal from '@/components/sections/footer/FooterBaseReveal';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Leaf, Utensils } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="directional-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="smallMedium"
        sizing="mediumSizeLargeTitles"
        background="blurBottom"
        cardStyle="soft-shadow"
        primaryButtonStyle="double-inset"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Menu",
          id: "#menu",
        },
        {
          name: "Reviews",
          id: "#testimonials",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="TLT - The Last Tribe"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroCentered
      background={{
        variant: "downward-rays-static",
      }}
      title="Experience Authentic Pakistani Cuisine"
      description="Discover the rich flavors and vibrant traditions of Pakistan at TLT - The Last Tribe, Gujranwala's top-rated dining destination."
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/handsome-smiling-hipster-model-sexy-unshaven-man-dressed-white-summer-tshirt-jeans-clothes-fashion-male-posing-near-blue-wall-studio-isolated_158538-26836.jpg",
          alt: "Happy customer Sarah",
        },
        {
          src: "http://img.b2bpic.net/free-photo/attractive-woman-trench-coat-city-street_1153-3871.jpg",
          alt: "Happy customer Michael",
        },
        {
          src: "http://img.b2bpic.net/free-photo/front-view-pretty-female-having-sore-throat-pink_179666-1858.jpg",
          alt: "Happy customer Emily",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-portrait-dark-skinned-woman-with-natural-curly-hair-clean-healthy-skin-smiles-broadly-expresses-happiness-has-perfect-white-teeth-wears-casual-clothes-isolated-blue-wall_273609-49802.jpg",
          alt: "Happy customer David",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-jolly-man-home-feeling-happy-grateful-life_482257-123005.jpg",
          alt: "Happy customer Fatima",
        },
      ]}
      avatarText="Loved by 1.7K+ happy diners!"
      buttons={[
        {
          text: "View Our Menu",
          href: "#menu",
        },
        {
          text: "Make a Reservation",
          href: "#contact",
        },
      ]}
      buttonAnimation="slide-up"
      marqueeItems={[
        {
          type: "text",
          text: "Gujranwala's Top-Rated",
        },
        {
          type: "text-icon",
          text: "Authentic Flavors",
          icon: Leaf,
        },
        {
          type: "text",
          text: "Exquisite Dining",
        },
        {
          type: "text-icon",
          text: "Generous Portions",
          icon: Utensils,
        },
        {
          type: "text",
          text: "Unforgettable Experience",
        },
      ]}
      marqueeSpeed={30}
      showMarqueeCard={true}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="Our Heritage, Your Experience"
      description="At TLT, we blend ancient culinary traditions with modern flair, offering a unique dining journey. Rated 4.7 stars by over 1700 patrons, our commitment to excellence is unwavering."
      metrics={[
        {
          value: "15+",
          title: "Years Serving",
        },
        {
          value: "200+",
          title: "Dishes Crafted",
        },
        {
          value: "1700+",
          title: "Happy Customers",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/two-men-cafe_23-2147775893.jpg"
      imageAlt="Elegant Pakistani restaurant interior dining area"
      mediaAnimation="slide-up"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentySeven
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "signature-biryani",
          title: "Signature Biryani",
          descriptions: [
            "Our acclaimed Chicken Biryani, slow-cooked to perfection with fragrant Basmati rice and a secret blend of spices.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/rice-spices-composition_23-2147894757.jpg",
          imageAlt: "Platter of chicken biryani",
        },
        {
          id: "mutton-karahi",
          title: "Traditional Karahi",
          descriptions: [
            "Experience the rich, aromatic flavors of our Mutton Karahi, cooked in a traditional wok with fresh herbs and tomatoes.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/grilled-beef-cooked-cast-iron-grill-generated-by-ai_188544-20542.jpg",
          imageAlt: "Mutton karahi in a cast iron pot",
        },
        {
          id: "grilled-kebabs",
          title: "Exquisite Grilled Kebabs",
          descriptions: [
            "A selection of tender, marinated seekh and shami kebabs, grilled over charcoal for an authentic smoky taste.",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/meat-sage-with-potatoes-bell-pepper-eggplant-cooked-charcoal_140725-7393.jpg",
          imageAlt: "Assortment of grilled kebabs",
        },
      ]}
      title="Signature Flavors & Ambiance"
      description="Indulge in our exquisite dishes and enjoy the captivating atmosphere of The Last Tribe, where every meal is a celebration."
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      carouselMode="buttons"
      products={[
        {
          id: "nihari",
          brand: "Traditional",
          name: "Nihari",
          price: "Rs 1200",
          rating: 5,
          reviewCount: "150",
          imageSrc: "http://img.b2bpic.net/free-photo/hunglae-curry-with-spices-pork-local-food-northern-thailand_1150-22985.jpg",
          imageAlt: "Bowl of beef nihari",
        },
        {
          id: "haleem",
          brand: "Classic",
          name: "Haleem",
          price: "Rs 950",
          rating: 4.8,
          reviewCount: "120",
          imageSrc: "http://img.b2bpic.net/free-photo/red-lentil-soup-with-herbs-white-bowl_114579-4281.jpg",
          imageAlt: "Bowl of chicken haleem",
        },
        {
          id: "samosa",
          brand: "Appetizer",
          name: "Crispy Samosa",
          price: "Rs 400",
          rating: 4.5,
          reviewCount: "200",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-meal-with-sambal-assortment_23-2149076086.jpg",
          imageAlt: "Plate of crispy samosas",
        },
        {
          id: "pulao",
          brand: "Signature",
          name: "Chicken Pulao",
          price: "Rs 1100",
          rating: 4.9,
          reviewCount: "180",
          imageSrc: "http://img.b2bpic.net/free-photo/pilaf-wooden-bowl-dried-fruits-rice-meat-table_140725-74153.jpg",
          imageAlt: "Plate of chicken pulao",
        },
        {
          id: "handi",
          brand: "Chef's Special",
          name: "Chicken Handi",
          price: "Rs 1500",
          rating: 5,
          reviewCount: "130",
          imageSrc: "http://img.b2bpic.net/free-photo/top-distant-view-cooked-vegetable-meal-including-vegetables-meat-inside-wooden-brown-desk_140725-61799.jpg",
          imageAlt: "Chicken handi in a traditional pot",
        },
        {
          id: "falooda",
          brand: "Dessert",
          name: "Royal Falooda",
          price: "Rs 600",
          rating: 4.7,
          reviewCount: "90",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-popsicles-with-red-grapefruit-ice_23-2148763628.jpg",
          imageAlt: "Glass of royal falooda",
        },
      ]}
      title="Our Exquisite Menu"
      description="Savor the taste of Pakistan with our chef's specials and traditional delights, crafted to perfection for an unforgettable culinary journey."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      carouselMode="buttons"
      testimonials={[
        {
          id: "1",
          name: "Sana Khan",
          role: "Food Blogger",
          testimonial: "TLT offers an unparalleled dining experience! The flavors are authentic, the ambiance is serene, and the service is impeccable. A true gem in Gujranwala.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-man-person-sitting-table-with-glasses-wine_23-2148016866.jpg",
          imageAlt: "Sana Khan",
        },
        {
          id: "2",
          name: "Ahmed Malik",
          role: "Local Entrepreneur",
          testimonial: "Every dish at The Last Tribe tells a story. The Nihari is a must-try – rich, tender, and simply divine. I bring all my business guests here.",
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-young-brunette-barber-girl-uniform-keeps-hand-close-mouth-holds-hair-clippers-looking-side-pink_141793-93059.jpg",
          imageAlt: "Ahmed Malik",
        },
        {
          id: "3",
          name: "Zara Ali",
          role: "Home Cook",
          testimonial: "As someone who loves Pakistani food, I can confidently say TLT nails it. The Biryani is heavenly, and the Falooda is the perfect end to any meal.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-happy-friends-table_23-2149213365.jpg",
          imageAlt: "Zara Ali",
        },
        {
          id: "4",
          name: "Usman Tariq",
          role: "Travel Vlogger",
          testimonial: "Visited Gujranwala and TLT was highly recommended. It exceeded all expectations! The traditional Karahi and Kebabs were out of this world.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-smiling-girl-shows-okay-ok-signs-look-satisfied-recommend-good-company-perfect-quality-praise-good-job-well-done-standing-pleased-against-white-background_176420-54380.jpg",
          imageAlt: "Usman Tariq",
        },
        {
          id: "5",
          name: "Fatima Sohail",
          role: "Restaurant Critic",
          testimonial: "A culinary masterpiece! TLT brings true Pakistani flavors to life with elegance and passion. Their dedication to quality shines through every dish.",
          imageSrc: "http://img.b2bpic.net/free-photo/mature-woman-striped-shirt-raising-hands-as-clasping-something-looking-excited-front-view_176474-52785.jpg",
          imageAlt: "Fatima Sohail",
        },
      ]}
      title="What Our Guests Say"
      description="Hear from our cherished customers about their unforgettable dining experiences and why TLT - The Last Tribe is their preferred choice for authentic Pakistani cuisine."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Foodie Pakistan",
        "Taste of Gujranwala",
        "Culinary Chronicles",
        "Travel Pakistan",
        "Dining Reviews PK",
        "Best Restaurants PK",
        "Gujranwala Eats",
      ]}
      title="Recognition & Trust"
      description="Proudly recognized by leading culinary critics and food enthusiasts for our commitment to quality and authentic Pakistani flavors."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={true}
      faqs={[
        {
          id: "reservation",
          title: "How do I make a reservation?",
          content: "You can easily make a reservation by calling us directly at 0370 1410014, or by sending a message via WhatsApp. We recommend booking in advance, especially for weekend dining.",
        },
        {
          id: "seating",
          title: "Do you offer outdoor seating or private dining?  ",
          content: "Yes, TLT features comfortable outdoor seating perfect for pleasant evenings. We also have a private dining room available for special occasions and larger gatherings. Please inquire when making your reservation.",
        },
        {
          id: "delivery",
          title: "Do you offer delivery or pickup services?",
          content: "Yes, we offer both pickup and delivery services through various online platforms. You can place your order by calling us directly or through our partner apps.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/table-set-dinning-table_1339-6426.jpg"
      imageAlt="Restaurant reception and host stand"
      mediaAnimation="slide-up"
      mediaPosition="right"
      title="Frequently Asked Questions"
      description="Find answers to common questions about reservations, dining options, and other services at TLT - The Last Tribe."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Reservations & Inquiries"
      title="Visit Us"
      description="Located in Prisma Mall, Main Grand Road, DC Colony, Gujranwala. We look forward to welcoming you to TLT - The Last Tribe for an unforgettable culinary journey."
      imageSrc="http://img.b2bpic.net/free-photo/building-night_1127-3365.jpg"
      imageAlt="Exterior view of TLT - The Last Tribe restaurant"
      mediaAnimation="slide-up"
      mediaPosition="left"
      inputPlaceholder="Your Email Address"
      buttonText="Send Message"
      termsText="By sending a message, you agree to our communication policy and privacy terms."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseReveal
      logoText="TLT - The Last Tribe"
      columns={[
        {
          title: "Quick Links",
          items: [
            {
              label: "Home",
              href: "#hero",
            },
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Menu",
              href: "#menu",
            },
            {
              label: "Reservations",
              href: "#contact",
            },
          ],
        },
        {
          title: "Our Offerings",
          items: [
            {
              label: "Signature Dishes",
              href: "#features",
            },
            {
              label: "Private Dining",
              href: "#faq",
            },
            {
              label: "Outdoor Seating",
              href: "#faq",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Reviews",
              href: "#testimonials",
            },
            {
              label: "Location",
              href: "https://www.google.com/maps/search/TLT+-+The+Last+Tribe+Gujranwala",
            },
            {
              label: "WhatsApp",
              href: "https://wa.me/03701410014",
            },
            {
              label: "Call Us",
              href: "tel:03701410014",
            },
          ],
        },
      ]}
      copyrightText="© 2024 TLT - The Last Tribe. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
