import React from 'react';
import References from '../components/layout/references';
import {
  Box,
  Container,
  Heading,
  Text,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Button,
  Center,
  Circle,
  Flex,
  Image,
  Icon,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  useColorModeValue,
  Link as ChakraLink,
} from '@chakra-ui/react'
import { CheckCircleIcon } from '@chakra-ui/icons'
import { CopyIcon, SettingsIcon } from '@chakra-ui/icons'
import { FaMagic } from 'react-icons/fa' // for magic wand icon
import backgroundVideo from '../assets/velkommenvideo.mp4'
import { FaChevronDown } from 'react-icons/fa'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import { useState, useEffect } from 'react'







const HomePage = () => {

    const faqs = [
    {
      question: 'Hvorfor velge Altihøyde?',
      answer:
        'Vi tilbyr sikre og fleksible løsninger i høyden, utført av erfarne og sertifiserte industriklatrere.',
    },
    {
      question: 'Hvordan jobber dere?',
      answer:
        'Vi kombinerer klatreteknikk og moderne utstyr for å gjennomføre vedlikehold, installasjon og inspeksjon på steder som er vanskelig tilgjengelige.',
    },
    {
      question: 'Hvem er kundene deres?',
      answer:
        'Vi jobber med både små og store bedrifter innen bygg, industri og infrastruktur.',
    },
    {
      question: 'Kan dere erstatte stillas eller lift?',
      answer:
        'Ja – i mange tilfeller er klatreteknikk et tryggere, raskere og rimeligere alternativ.',
    },
    {
      question: 'Hvordan kommer vi i gang?',
      answer:
        'Ta kontakt via nettsiden eller telefon – vi setter opp en gratis befaring og gir deg et uforpliktende tilbud.',
    },
  ]

  const services = [
    {
      title: 'Fasadevask & Vedlikehold',
      description: 'Denne tjenesten inkluderer grundig rengjøring og vedlikehold av bygningens fasade, inkludert vinduer, takrenner og andre overflater.',
      image: '/logo.png',
      link: '/tjenester/fasadevask',
    },
    {
      title: 'Inspeksjon & Dokumentasjon',
      description: 'Denne tjenesten tilbyr grundig inspeksjon av bygningens struktur og overflater, inkludert dokumentasjon av tilstand og eventuelle skader.',
      image: '/logo.png',
      link: '/tjenester/inspeksjon',
    },
    {
      title: 'Montering & Installasjon',
      description: 'Denne tjenesten inkluderer montering og installasjon av ulike typer utstyr og systemer, som for eksempel solcellepaneler, antenner eller sikkerhetsutstyr.',
      image: '/logo.png',
      link: '/tjenester/montering',
    },
    {
      title: 'Spesialoppdrag',
      description: 'Denne tjenesten tilbyr spesialiserte løsninger for unike utfordringer, som for eksempel reparasjon av tak eller installasjon av spesialutstyr.',
      image: '/logo.png',
      link: '/tjenester/spesialoppdrag',
    },
    {
      title: 'Sikring & Sikkerhet',
      description: 'Denne tjenesten inkluderer installasjon av sikkerhetssystemer, som for eksempel fallbeskyttelse, rekkverk eller sikkerhetsnett.',
      image: '/logo.png',
      link: '/tjenester/sikring',
    },
    {
      title: 'Industri & Spesialarbeid',
      description: 'Denne tjenesten tilbyr spesialiserte løsninger for industrielt arbeid i høyden, inkludert vedlikehold av industrielle anlegg og installasjon av spesialutstyr.',
      image: '/logo.png',
      link: '/tjenester/industri',
    },
  ]

  // Intersection observer for counting stats
  const [ref, inView] = useInView({
  triggerOnce: true,
  threshold: 0.5,
})

const [isMobile, setIsMobile] = useState(false)

useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])


  

  return (

   <div>
  <div>

     
     <div
  data-hero
  style={{
    position: 'relative',
    height: '85vh',
    overflow: 'hidden',
    marginTop: '130px',
  }}
>
  <video
    src={backgroundVideo}
    autoPlay
    loop
    muted
    playsInline
    style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transform: 'translate(-50%, -50%)',
      zIndex: 0,
    }}
  />

  {/* Overlay */}
  <div
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 1,
      pointerEvents: 'none',
      background: 'linear-gradient(90deg, rgba(20,40,60,0.7) 0%, rgba(20,40,60,0.3) 40%, rgba(20,40,60,0.05) 100%)',
    }}
  />

  {/* Tekstinnhold */}
  <div
    style={{
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      zIndex: 2,
      color: '#fff',
      textAlign: 'center',
      width: '100%',
      padding: isMobile ? '0 4vw' : '0 6vw',
      textShadow: '0 4px 10px rgba(0,0,0,0.7)',
    }}
  >
    <h1
      style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: isMobile ? '2rem' : 'clamp(2.7rem, 7vw, 4rem)',
        fontWeight: 800,
        letterSpacing: '1.2px',
        lineHeight: 1.1,
        marginBottom: isMobile ? '1.2rem' : '2.5rem',
        whiteSpace: 'normal',
      }}
    >
      SAMMEN NÅR VI HØYDENE
    </h1>
    <div
      style={{
        fontSize: isMobile ? '1rem' : '1.3rem',
        fontWeight: 500,
        letterSpacing: '0.5px',
        opacity: 0.95,
        display: 'flex',
        justifyContent: 'center',
        gap: isMobile ? '1rem' : '2rem',
        flexWrap: 'wrap',
      }}
    >
      <span>SIKKER</span>
      <span>|</span>
      <span>MILJØVENNLIG</span>
      <span>|</span>
      <span>KVALITET</span>
    </div>
  </div>

  {/* Scroll ned pil */}
  <div
    onClick={() => {
      const nextSection = document.getElementById('next-section')
      if (nextSection) {
        const targetY = nextSection.getBoundingClientRect().top + window.pageYOffset - 40
        const step = 20 // px per frame
        const interval = 8 // ms per frame (juster for fart)
        let currentY = window.pageYOffset

        const scrollDown = () => {
          currentY += step
          if (currentY < targetY) {
            window.scrollTo(0, currentY)
            setTimeout(scrollDown, interval)
          } else {
            window.scrollTo(0, targetY)
          }
        }
        scrollDown()
      }
    }}
    style={{
      position: 'absolute',
      bottom: '32px',
      left: '50%',
      transform: 'translateX(-50%)',
      cursor: 'pointer',
      zIndex: 3,
      fontSize: '1.2rem',
      color: '#fff',
      animation: 'bounce 2s infinite',
      background: 'rgba(0,0,0,0.18)',
      borderRadius: '50%',
      padding: '6px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
    }}
  >
    <FaChevronDown />
  </div>
  <style>
    {`
      @keyframes bounce {
        0%, 100% { transform: translateX(-50%) translateY(0); }
        50% { transform: translateX(-50%) translateY(-8px); }
      }
    `}
  </style>
</div>
  </div>





    <Box id="next-section" bg="gray.100" py={{ base: 12, md: 20 }}>
  <Container maxW="6xl" px={{ base: 4, md: 0 }}>
    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={{ base: 12, md: 20 }} textAlign="center">
      
      <Box>
        <Circle
          size={{ base: '60px', md: '80px' }}
          bg="orange.500"
          color="white"
          mx="auto"
          mb={{ base: 4, md: 6 }}
          boxShadow="lg"
        >
          <CopyIcon boxSize={{ base: 6, md: 10 }} />
        </Circle>
        <Heading
          as="h3"
          size={{ base: 'sm', md: 'md' }}
          mb={3}
          fontWeight="bold"
          letterSpacing="wider"
        >
          INDUSTRIKLATRING
        </Heading>
        <Text
          fontSize={{ base: 'sm', md: 'md' }}
          color="gray.600"
          maxW="350px"
          mx="auto"
          lineHeight="1.7"
        >
          Vi er blant Norges mest erfarne klatrere. Vi har godkjent utdannelse opp til sertifisert sikringsleder nivå 1, og kan holde kurs for selskaper med mannskap som trenger å jobbe i høyden.
        </Text>
      </Box>

      <Box>
        <Circle
          size={{ base: '60px', md: '80px' }}
          bg="orange.500"
          color="white"
          mx="auto"
          mb={{ base: 4, md: 6 }}
          boxShadow="lg"
        >
          <SettingsIcon boxSize={{ base: 6, md: 10 }} />
        </Circle>
        <Heading
          as="h3"
          size={{ base: 'sm', md: 'md' }}
          mb={3}
          fontWeight="bold"
          letterSpacing="wider"
        >
          HÅNDVERK
        </Heading>
        <Text
          fontSize={{ base: 'sm', md: 'md' }}
          color="gray.600"
          maxW="350px"
          mx="auto"
          lineHeight="1.7"
        >
          Med på laget er både ingeniører, snekkere og andre faggrupper med meget god kunnskap om byggfag, vedlikehold og montasje.
        </Text>
      </Box>

      <Box>
        <Circle
          size={{ base: '60px', md: '80px' }}
          bg="orange.500"
          color="white"
          mx="auto"
          mb={{ base: 4, md: 6 }}
          boxShadow="lg"
        >
          <Icon as={FaMagic} boxSize={{ base: 6, md: 10 }} />
        </Circle>
        <Heading
          as="h3"
          size={{ base: 'sm', md: 'md' }}
          mb={3}
          fontWeight="bold"
          letterSpacing="wider"
        >
          MAGI
        </Heading>
        <Text
          fontSize={{ base: 'sm', md: 'md' }}
          color="gray.600"
          maxW="350px"
          mx="auto"
          lineHeight="1.7"
        >
          Med tauteknikker når man steder som før var svært kostnadskrevende å komme til. På kortere tid kan vi løse avanserte problemer og ditt firma spare penger.
        </Text>
      </Box>

    </SimpleGrid>
  </Container>
</Box>



      

     
      <Box bg="white" py={{ base: 10, md: 24 }}>
  <Container maxW="6xl">
    <Flex
      direction={{ base: 'column-reverse', md: 'row' }}
      align={{ base: 'start', md: 'center' }}
      gap={{ base: 8, md: 10 }}
    >
      <Box flex="1">
        <Text color="green.500" fontWeight="bold" fontSize={{ base: 'md', md: 'lg' }} mb={2}>
          HVEM VI ER
        </Text>
        <Heading
          as="h2"
          size={{ base: 'xl', md: '2xl' }}
          mb={4}
          fontWeight="extrabold"
          lineHeight="short"
        >
          SPESIALISTER I HØYDEN
        </Heading>
        <Text fontSize={{ base: 'md', md: 'lg' }} mb={4} color="gray.700">
          Med erfarne og sertifiserte industriklatrere tilbyr Altihøyde fleksible og trygge løsninger i høyden.
        </Text>
        <Text fontSize="sm" color="gray.600" mb={4}>
          Vi utfører vedlikehold, inspeksjon og spesialoppdrag der lift og stillas ikke strekker til. Hver kunde får
          personlig oppfølging og effektive løsninger – tilpasset krevende miljøer og høyder.
        </Text>
        <Text fontSize="sm" color="gray.500" mb={6}>
          I 2024 hadde vi en kundetilfredshet på 5.78/6 – det er vi stolte av.
        </Text>
        <Button
          as={ChakraLink}
          href="/om-oss"
          colorScheme="green"
          size={{ base: 'md', md: 'lg' }}
          rightIcon={<span>›</span>}
        >
          Les mer om oss
        </Button>
      </Box>

      <Box flex="1" w="100%">
        <Image
          src="/logo.png"
          alt="Altihøyde arbeid"
          borderRadius="xl"
          boxShadow="lg"
          objectFit="cover"
          w="100%"
          maxH={{ base: '250px', md: '500px' }}
        />
      </Box>
    </Flex>
  </Container>
</Box>


     
   <Box bg="gray.900" color="white" py={16} ref={ref}>
      <Container maxW="6xl">
        <SimpleGrid columns={{ base: 1, md: 4 }} spacing={10} textAlign="center">
          <Stat>
            {inView && (
              <CountUp end={7} duration={2} suffix=" år">
                {({ countUpRef }) => (
                  <StatNumber ref={countUpRef} fontSize="4xl" color="green.400" />
                )}
              </CountUp>
            )}
            <StatLabel mt={2}>Erfaring med fasadearbeid og arbeid i høyden</StatLabel>
          </Stat>
          <Stat>
            {inView && (
              <CountUp end={500} duration={2.5} suffix="+">
                {({ countUpRef }) => (
                  <StatNumber ref={countUpRef} fontSize="4xl" color="green.400" />
                )}
              </CountUp>
            )}
            <StatLabel mt={2}>Årlige oppdrag i Agder og Gøteborg</StatLabel>
          </Stat>
          <Stat>
            {inView && (
              <CountUp end={5} duration={2}>
                {({ countUpRef }) => (
                  <StatNumber ref={countUpRef} fontSize="4xl" color="green.400" />
                )}
              </CountUp>
            )}
            <StatLabel mt={2}>Dedikerte og sertifiserte klatrere</StatLabel>
          </Stat>
          <Stat>
            {inView && (
              <CountUp end={110} duration={2} suffix="%">
                {({ countUpRef }) => (
                  <StatNumber ref={countUpRef} fontSize="4xl" color="green.400" />
                )}
              </CountUp>
            )}
            <StatLabel mt={2}>Personlig service og faste oppdrag</StatLabel>
          </Stat>
        </SimpleGrid>
      </Container>
    </Box>

      
      <Box bg="white" py={{ base: 16, md: 24 }}>
        <Container maxW="6xl">
          <Heading as="h2" size="xl" mb={12} textAlign="center" fontWeight="extrabold">
            Våre tjenester
          </Heading>
          <SimpleGrid columns={{ base: 1, md: 3 }} spacing={10}>
            {services.map((service, index) => (
              <Box
                key={index}
                borderRadius="xl"
                overflow="hidden"
                boxShadow="md"
                transition="all 0.3s"
                _hover={{ boxShadow: 'xl', transform: 'translateY(-4px)' }}
                bg="gray.50"
              >
                <Image src={service.image} alt={service.title} w="100%" h="200px" objectFit="cover" />
                <Box p={6}>
                  <Heading as="h3" size="md" mb={2} color="gray.800">
                    {service.title}
                  </Heading>
                  <Text fontSize="sm" mb={4} color="gray.600">
                    {service.description}
                  </Text>
                  <Button as={ChakraLink} href={service.link} colorScheme="green" size="sm">
                    Les mer
                  </Button>
                </Box>
              </Box>
            ))}
          </SimpleGrid>
        </Container>
      </Box>

     
      <Box bg="gray.100" py={{ base: 16, md: 28 }}>
  <Container maxW="6xl">
    <Heading
      as="h2"
      size={{ base: 'lg', md: 'xl' }}
      mb={4}
      textAlign="center"
      fontWeight="extrabold"
      lineHeight="short"
    >
      Hvorfor velge Alt i Høyde AS?
    </Heading>
    <Text
      color="green.600"
      fontSize={{ base: 'md', md: 'lg' }}
      textAlign="center"
      mb={{ base: 8, md: 12 }}
      px={{ base: 4, md: 0 }}
    >
      Effektive løsninger i høyden – trygt, raskt og uten unødvendige kostnader.
    </Text>

    <SimpleGrid columns={{ base: 1, md: 2 }} spacing={{ base: 10, md: 12 }}>
      <Box>
        <Image
          src="/logo.png"
          alt="Industriklatrer i arbeid"
          borderRadius="2xl"
          boxShadow="xl"
          objectFit="cover"
          w="100%"
          maxH={{ base: '300px', md: '500px' }}
        />
      </Box>

      <Flex direction="column" justify="center" gap={4}>
        {[
          'Trygg tilgang der andre ikke når frem',
          'Fullservice-leverandør innen klatring, inspeksjon og vedlikehold',
          'Kostnadseffektive løsninger uten behov for lift eller stillas',
          'Rask respons og fleksibilitet i prosjektstart',
          'Minimale forstyrrelser – ingen veisperringer eller avbrudd',
          'Sikkerhet i fokus – sertifiserte og erfarne klatrere',
          'Bærekraftige og miljøvennlige metoder',
        ].map((text, i) => (
          <Flex key={i} align="start" gap={3}>
            <CheckCircleIcon color="green.500" mt={1} boxSize={5} />
            <Text
              fontSize={{ base: 'sm', md: 'md' }}
              color="gray.800"
              fontWeight="medium"
              lineHeight="1.5"
            >
              {text}
            </Text>
          </Flex>
        ))}

        <Box
          mt={{ base: 6, md: 8 }}
          bg="white"
          p={{ base: 5, md: 6 }}
          borderRadius="xl"
          boxShadow="md"
        >
          <Text fontSize={{ base: 'md', md: 'lg' }} fontWeight="bold" mb={2} color="gray.800">
            Har du et prosjekt i høyden?
          </Text>
          <Text fontSize="sm" color="gray.600" mb={4}>
            Våre eksperter gir deg trygge og effektive løsninger – tilpasset dine behov.
          </Text>
          <Button as={ChakraLink} href="/kontakt" size="md" colorScheme="green">
            Kontakt oss i dag
          </Button>
        </Box>
      </Flex>
    </SimpleGrid>
  </Container>
</Box>



 {/* Referanser */}
      <References />



      
      <Box bg="gray.50" py={{ base: 12, md: 24 }}>
  <Container maxW="4xl" px={{ base: 4, md: 0 }}>
    <Heading
      as="h2"
      size={{ base: 'lg', md: 'xl' }}
      mb={{ base: 6, md: 10 }}
      textAlign="center"
      fontWeight="extrabold"
      letterSpacing="-0.5px"
    >
      Ofte stilte spørsmål
    </Heading>

    <Accordion allowToggle>
      {faqs.map((faq, index) => (
        <AccordionItem
          key={index}
          border="1px solid"
          borderColor="gray.200"
          borderRadius="xl"
          mb={4}
          bg="white"
          boxShadow="sm"
          overflow="hidden"
          _hover={{ boxShadow: 'md' }}
        >
          {({ isExpanded }) => (
            <>
              <h3>
                <AccordionButton
                  py={{ base: 4, md: 5 }}
                  px={{ base: 4, md: 6 }}
                  _expanded={{ bg: 'gray.100' }}
                  transition="all 0.3s"
                >
                  <Box
                    flex="1"
                    textAlign="left"
                    fontWeight="medium"
                    fontSize={{ base: 'md', md: 'lg' }}
                    color="gray.800"
                  >
                    {faq.question}
                  </Box>
                  <AccordionIcon />
                </AccordionButton>
              </h3>
              <AccordionPanel
                px={{ base: 4, md: 6 }}
                pb={{ base: 4, md: 6 }}
                color="gray.600"
                fontSize={{ base: 'sm', md: 'md' }}
                lineHeight="1.75"
              >
                {faq.answer}
              </AccordionPanel>
            </>
          )}
        </AccordionItem>
      ))}
    </Accordion>
  </Container>
</Box>


    </div>
  )
}
  

export default HomePage
