import {
  Box,
  Flex,
  Stack,
  Text,
  Link,
  IconButton,
  HStack,
  useColorModeValue,
} from '@chakra-ui/react'
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaHome,
  FaEnvelope,
  FaPhoneAlt,
  FaIdBadge,
  FaArrowUp,
} from 'react-icons/fa'
import { useState, useEffect } from 'react'


const InfoItem = ({ icon, children, isLink, href, color }) => (
  <HStack spacing={3} opacity={0.85} _hover={{ opacity: 1 }} transition="opacity 0.3s ease">
    <Box color={color} fontSize="lg">
      {icon}
    </Box>
    {isLink ? (
      <Link
        href={href}
        isExternal={href?.startsWith('http')}
        color={color}
        fontWeight="semibold"
        fontSize="sm"
        _hover={{ textDecoration: 'underline', color: 'orange.400' }}
      >
        {children}
      </Link>
    ) : (
      <Text color={color} fontWeight="semibold" fontSize="sm">
        {children}
      </Text>
    )}
  </HStack>
)

const LocationSection = ({ flag, title, items, color }) => (
  <Stack spacing={3} minW={{ base: '100%', md: '280px' }} mb={{ base: 6, md: 0 }}>
    <Text fontSize="xl" fontWeight="bold" color={color} letterSpacing="wider" textShadow="0 1px 1px rgba(0,0,0,0.2)">
      {flag} {title}
    </Text>
    {items.map(({ icon, text, isLink, href }, i) => (
      <InfoItem key={i} icon={icon} isLink={isLink} href={href} color={color}>
        {text}
      </InfoItem>
    ))}
  </Stack>
)

const socials = [
  {
    label: 'Facebook',
    icon: <FaFacebook />,
    href: 'https://www.facebook.com/people/ALTiHØYDE/100066722360848/',
    color: '#3b5998',
  },
  {
    label: 'Instagram',
    icon: <FaInstagram />,
    href: 'https://www.instagram.com/altihoyde/',
    color: '#e4405f',
  },
  {
    label: 'LinkedIn',
    icon: <FaLinkedin />,
    href: 'https://www.linkedin.com/company/altihoyde/',
    color: '#0077b5',
  },
]

export default function Footer() {
  const bg = useColorModeValue(
    'linear-gradient(135deg, #fff7f0 0%, #ffe2cc 100%)',
    'linear-gradient(135deg, #1a1a1a 0%, #111 100%)'
  )

  const textColor = useColorModeValue('#222222', 'gray.100')
  const mutedColor = useColorModeValue('gray.600', 'gray.400')

  const norgeItems = [
    {
      icon: <FaHome />,
      text: 'Vigeveien 30, 4633 Kristiansand S',
      isLink: true,
      href: 'https://www.google.com/maps/place/Vigeveien+30,+4633+Kristiansand',
    },
    { icon: <FaEnvelope />, text: 'mail@altihoyde.no', isLink: true, href: 'mailto:mail@altihoyde.no' },
    { icon: <FaPhoneAlt />, text: '+47 45588613', isLink: true, href: 'tel:+4745588613' },
    { icon: <FaIdBadge />, text: 'Org. nr: 932 155 915' },
  ]

  const sverigeItems = [
    {
      icon: <FaHome />,
      text: 'Stigbergsliden 13, 41463 Göteborg',
      isLink: true,
      href: 'https://www.google.com/maps/place/Stigbergsliden+13,+414+63+Göteborg,+Sverige',
    },
    { icon: <FaEnvelope />, text: 'sc@altihoyde.se', isLink: true, href: 'mailto:sc@altihoyde.se' },
    { icon: <FaPhoneAlt />, text: '+46 760323439', isLink: true, href: 'tel:+46760323439' },
    { icon: <FaIdBadge />, text: 'Org. nr: 502094-8286' },
  ]

  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const handleScroll = () => setShowButton(window.pageYOffset > 300)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <Box
      as="footer"
      bg={bg}
      py={{ base: 12, md: 16 }}
      w="100%"
      position="relative"
      backdropFilter="blur(10px)"
      borderTop="1px solid"
      borderColor="rgba(255,165,0,0.25)"
    >
      <Box maxW="1300px" mx="auto" px={{ base: 6, md: 12 }}>
        <Flex
          direction={{ base: 'column', md: 'row' }}
          justify="space-between"
          align="flex-start"
          flexWrap="wrap"
          gap={{ base: 10, md: 0 }}
          mb={10}
        >
          <LocationSection flag="🇳🇴" title="Alt i Høyde AS" items={norgeItems} color={textColor} />

          <Stack
            spacing={1}
            minW={{ base: '100%', md: '200px' }}
            textAlign={{ base: 'left', md: 'center' }}
            color={textColor}
            fontWeight="semibold"
          >
            <Text fontSize="xl" fontWeight="bold" mb={2}>
              Åpningstider
            </Text>
            <Text>Mandag – Fredag</Text>
            <Text>07:00 – 17:00</Text>
          </Stack>

          <LocationSection flag="🇸🇪" title="Alt i Höyde AS" items={sverigeItems} color={textColor} />
        </Flex>

        <Flex justify="center" gap={6} mb={8}>
          {socials.map(({ label, icon, href, color }) => (
            <Link
              key={label}
              href={href}
              isExternal
              aria-label={label}
              _hover={{
                transform: 'scale(1.15)',
                color: color,
                bg: 'rgba(255,255,255,0.05)',
                borderRadius: 'md',
                padding: '4px',
              }}
              transition="all 0.3s ease"
              fontSize="2xl"
            >
              {icon}
            </Link>
          ))}
        </Flex>

        <Text
          fontSize="sm"
          textAlign="center"
          color={mutedColor}
          letterSpacing="0.1em"
          fontWeight="medium"
        >
          © {new Date().getFullYear()} Alt i Høyde AS. Alle rettigheter reservert.
        </Text>
      </Box>

      {showButton && (
        <IconButton
          aria-label="Scroll to top"
          icon={<FaArrowUp />}
          onClick={scrollToTop}
          position="fixed"
          bottom="30px"
          right="30px"
          size="lg"
          isRound
          colorScheme="orange"
          boxShadow="xl"
          bg={useColorModeValue('orange.400', 'orange.500')}
          _hover={{ bg: useColorModeValue('orange.500', 'orange.600'), color: 'white' }}
          transition="all 0.3s ease"
          zIndex="1000"
        />
      )}
    </Box>
  )
}
