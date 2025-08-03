import React from 'react'
import References from "../../components/layout/references";
import '../css/OmOss.css'; // eller tilsvarende sti

import { Box, Container, Heading, SimpleGrid, Image, Text, Button, Link as ChakraLink, Stack, Flex } from '@chakra-ui/react';




function Tjenester() {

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

  return (
    <>
    <div className="carousel">
  <img src="/bildekarusell1.png" alt="Tjenester" className="carousel-img" />
  <div className="omoss-overlay">
    <h1>TJENESTER</h1>
    <p>Se våre tjenester for arbeid i høyden</p>
    <a href="/kontakt" className="omoss-btn">Kontakt ›</a>
  </div>
</div>
    
    
    
  <Box
  bg="linear-gradient(120deg, #edece7 0%, #f6f5f1 100%)"
  py={{ base: 15, md: 28 }}
>
    <Container maxW="6xl">
      <Heading
  as="h2"
  size="xl"
  mt={{ base: 36, md: 13 }} // 36 gir ca 90px ekstra på mobil
  mb={16}
  textAlign="center"
  fontWeight="bold"
  color="black"
>
  Tjenestene vi tilbyr omfatter:
</Heading>

    <SimpleGrid columns={{ base: 1, md: 3 }} spacing={12}>
      {services.map((service, index) => (
        <Box
          key={index}
          bg="white"
          borderRadius="xl"
          overflow="hidden"
          boxShadow="md"
          transition="all 0.3s ease"
          _hover={{ boxShadow: 'xl', transform: 'translateY(-6px)' }}
          display="flex"
          flexDirection="column"
        >
          <Image
            src={service.image}
            alt={service.title}
            objectFit="cover"
            w="100%"
            h="220px"
          />
          <Box p={6} flex="1">
            <Heading as="h3" size="md" mb={3} color="#1f2937">
              {service.title}
            </Heading>
            <Text fontSize="sm" mb={4} color="gray.600" lineHeight="1.6">
              {service.description}
            </Text>
            <Button
              as={ChakraLink}
              href={service.link}
              variant="ghost"
              colorScheme="green"
              size="sm"
              mt="auto"
              fontWeight="medium"
            >
              Les mer
            </Button>
          </Box>
        </Box>
      ))}
    </SimpleGrid>
  </Container>
</Box>





    <References />
    </>
  )
}

export default Tjenester