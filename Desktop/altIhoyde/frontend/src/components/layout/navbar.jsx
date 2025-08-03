import { useState, useEffect, useMemo, useRef } from 'react'
import {
  Box, Flex, HStack, IconButton, Image, Link, VStack,
  Drawer, DrawerOverlay, DrawerContent,
  useDisclosure, useBreakpointValue
} from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import { FaInstagram, FaLinkedin, FaFacebook } from 'react-icons/fa'
import { CloseIcon, ChevronDownIcon } from '@chakra-ui/icons'
import { FiGlobe } from 'react-icons/fi'

const navLinks = [
  { label: 'TJENESTER', to: '/tjenester', children: [
      { label: 'Fasadevask', href: '/tjenester/fasadevask' },
      { label: 'Industri og Vedlikehold', href: '#industri' },
      { label: 'Tak og Avløp', href: '#tak' },
      { label: 'Sikring og Montering', href: '#sikring' },
      { label: 'Spesialoppdrag', href: '#spesial' },
    ] },
  { label: 'OM OSS', to: '/om-oss', children: [
      { label: 'Kvalitet og sikkerhet', href: '/kvalitet_og_sikkerhet' },
      { label: 'Møt teamet vårt', href: '#team' },
    ] },
  { label: 'KONTAKT OSS', to: '/kontakt', children: [
      { label: 'Be om tilbud', href: '#tilbud' },
      { label: 'Jobbe hos oss?', href: '#jobb' },
      { label: 'Ofte stilte spørsmål', href: '#faq' },
    ] },
  { label: 'PROSJEKTER', to: '/referanser', children: [
      { label: 'Kundehistorier', href: '#historier' },
      { label: 'Prosjektgalleri', href: '#galleri' },
      { label: 'Kundevurderinger', href: '#vurderinger' },
    ] },
]

const socialIcons = [
  { icon: <FaInstagram />, href: 'https://www.instagram.com/altihoyde/', label: 'Instagram' },
  { icon: <FaLinkedin />, href: 'https://www.linkedin.com/company/alt-i-høyde/', label: 'LinkedIn' },
  { icon: <FaFacebook />, href: 'https://www.facebook.com/altihoyde/', label: 'Facebook' },
]

const NavLink = ({ href, label, styles }) => {
  const isInternal = href.startsWith('/')
  return (
    <Link
      as={isInternal ? RouterLink : 'a'}
      to={isInternal ? href : undefined}
      href={!isInternal ? href : undefined}
      px={4}
      py={2}
      width="100%"
      fontSize="md"
      fontWeight="medium"
      color={styles.linkColor}
      _hover={{ bg: styles.hoverColor, color: 'white', textDecoration: 'none' }}
    >
      {label}
    </Link>
  )
}

const NavSettings = ({ styles }) => {
  const [open, setOpen] = useState(false)
  const dropdownRef = useRef(null)
  const iconRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const handleClick = (e) => {
      // Lukk hvis klikket er utenfor dropdown OG utenfor ikonet
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        iconRef.current &&
        !iconRef.current.contains(e.target)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [open])

  const handleIconClick = () => setOpen((v) => !v)

  return (
    <Box position="relative">
      <HStack spacing={1}>
        <IconButton
          ref={iconRef}
          icon={
            <Box
              as={FiGlobe}
              fontSize="22px"
              color={styles.linkColor}
              transition="transform 0.3s"
              transform={open ? "rotate(360deg)" : "rotate(0deg)"}
            />
          }
          aria-label="Vis sosiale medier"
          variant="ghost"
          onClick={handleIconClick}
          _hover={{ color: styles.hoverColor }}
        />
      </HStack>
      {open && (
        <VStack
          ref={dropdownRef}
          position="absolute"
          top="calc(100% + 8px)"
          right="50%"
          transform="translateX(50%)"
          bg={styles.dropdownBgColor}
          border="1px solid"
          borderColor={styles.borderColor}
          boxShadow="lg"
          borderRadius="md"
          spacing={2}
          align="center"
          p={2}
          zIndex={999}
          minW="64px"
          maxW="90px"
        >
          {socialIcons.map(({ icon, href, label }) => (
            <Link
              key={label}
              href={href}
              isExternal
              aria-label={label}
              borderRadius="md"
              p={2}
              display="flex"
              justifyContent="center"
              alignItems="center"
              _hover={{
                bg: styles.hoverColor,
                color: "white",
                transition: "background 0.2s, color 0.2s"
              }}
            >
              <Box fontSize="22px">{icon}</Box>
            </Link>
          ))}
        </VStack>
      )}
    </Box>
  )
}

const CustomHamburgerIcon = ({ color = 'black' }) => (
  <Box display="flex" flexDirection="column" gap="6px" padding="4px">
    <Box height="3px" width="33.5px" bg={color} borderRadius="md" />
    <Box height="3px" width="33.5px" bg={color} borderRadius="md" />
    <Box height="3px" width="33.5px" bg={color} borderRadius="md" />
  </Box>
)

export default function Navbar() {
  const [hoveredMenu, setHoveredMenu] = useState(null)
  const { isOpen, onOpen, onClose } = useDisclosure()
  const isMobile = useBreakpointValue({ base: true, md: false })
  const [isShrunk, setIsShrunk] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsShrunk(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const styles = useMemo(() => ({
    linkColor: 'gray.800',
    hoverColor: '#f4a300',
    bgColor: 'white',
    borderColor: 'gray.200',
    dropdownBgColor: 'gray.50',
  }), [])

  const renderDropdown = (children) => (
    <Box
      position="absolute"
      top="calc(100% + 1px)" // Flytter dropdown-boksen litt høyere opp
      left="50%"
      transform="translateX(-50%)"
      bg={styles.dropdownBgColor}
      border="1px solid"
      borderColor={styles.borderColor}
      boxShadow="lg"
      borderRadius="md"
      minW="220px"
      zIndex={999}
    >
      <VStack align="start" spacing={0} p={2}>
        {children.map((link) => (
          <NavLink key={link.label} {...link} styles={styles} />
        ))}
      </VStack>
    </Box>
  )

  return (
    <Box
      position="fixed"
      top={0}
      width="100%"
      zIndex={1000}
      bg={styles.bgColor}
      borderBottom="1px solid"
      borderColor={styles.borderColor}
      px={{ base: 4, md: 10, lg: 20 }}
      height={isShrunk ? '60px' : '130px'}
      transition="height 0.3s ease, box-shadow 0.3s ease"
      boxShadow={isShrunk ? 'sm' : 'none'}
    >
      <Flex justify="space-between" align="center" height="100%">
        <Link as={RouterLink} to="/" aria-label="Gå til forsiden">
          <Image
            src="/logo4.png"
            alt="Alt i Høyde logo"
            height={isShrunk ? '45px' : '95px'}
            transition="height 0.3s ease"
          />
        </Link>

        {isMobile ? (
          <Box ml={{ base: '-3', sm: '-5', md: '0' }}>
            <IconButton
              icon={<CustomHamburgerIcon color={styles.linkColor} />}
              onClick={onOpen}
              aria-label="Åpne meny"
              variant="ghost"
              _hover={{ color: styles.hoverColor }}
              size="lg"
              marginRight={17}
            />
            <Drawer
              isOpen={isOpen}
              placement="top"
              onClose={onClose}
              size="full"
              motionPreset="slideInTop" // Legg til denne linjen!
            >
              <DrawerOverlay />
              <DrawerContent bg={styles.bgColor} color={styles.linkColor}>
                <Flex direction="column" height="100vh" justify="space-between" px={{ base: 4, md: 10, lg: 20 }} py={0}>
                  <Flex justify="space-between" align="center" height={isShrunk ? '60px' : '130px'} px={0}>
                    <Link as={RouterLink} to="/" aria-label="Gå til forsiden">
                      <Image
                        src="/logo4.png"
                        alt="Alt i Høyde logo"
                        height={isShrunk ? '45px' : '95px'}
                        transition="height 0.3s ease"
                      />
                    </Link>
                    <IconButton
                      icon={<CloseIcon />}
                      aria-label="Lukk meny"
                      onClick={onClose}
                      variant="ghost"
                      fontSize="32px"
                      color={styles.linkColor}
                      _hover={{ color: styles.hoverColor }}
                      size="lg"
                      ml={2}
                      position="relative"
                      top="1px"      // Flytt ned
                      left="-17px"   // Flytt til venstre
                    />
                  </Flex>
                  <Box pt={6} flex="1" overflowY="auto" width="100%">
                    <VStack align="start" spacing={4} mt={19} pl={2}>
                      {navLinks.map(({ label, to, children }) => (
                        <Box key={label} width="100%">
                          <Link
                            as={RouterLink}
                            to={to}
                            fontSize="lg"
                            fontWeight="semibold"
                            color={styles.linkColor}
                            _hover={{ color: styles.hoverColor }}
                            onClick={onClose}
                          >
                            {label}
                          </Link>
                          {children && (
                            <VStack align="start" spacing={1} pl={4} mt={1}>
                              {children.map(({ label: subLabel, href }) => {
                                const isInternal = href.startsWith('/')
                                return (
                                  <Link
                                    key={subLabel}
                                    as={isInternal ? RouterLink : 'a'}
                                    to={isInternal ? href : undefined}
                                    href={!isInternal ? href : undefined}
                                    fontSize="sm"
                                    color={styles.linkColor}
                                    _hover={{ color: styles.hoverColor }}
                                    _focus={{ boxShadow: 'outline' }}
                                    onClick={onClose}
                                  >
                                    <Box as="span" mr={1}>–</Box>
                                    {subLabel}
                                  </Link>
                                )
                              })}
                            </VStack>
                          )}
                        </Box>
                      ))}
                    </VStack>
                    <Box mt={130} mb={2} width="100%">
                      <Box
                        borderTop="1px solid"
                        borderColor={styles.borderColor}
                        width="100%"
                        mb={3}
                      />
                      <HStack justify="center" spacing={8} width="100%">
                        {socialIcons.map(({ icon, href, label }) => (
                          <Link
                            key={label}
                            href={href}
                            isExternal
                            aria-label={label}
                            color={styles.linkColor}
                            fontSize="2xl"
                            _hover={{ color: styles.hoverColor }}
                          >
                            {icon}
                          </Link>
                        ))}
                      </HStack>
                    </Box>
                  </Box>
                </Flex>
              </DrawerContent>
            </Drawer>
          </Box>
        ) : (
          <>
            <HStack
              spacing={6} // Fast spacing mellom linker
              align="center"
              transition="all 0.3s ease"
              ml="1"
            >
              {navLinks.map(({ label, to, children }) => (
                <Box
                  key={label}
                  position="relative"
                  onMouseEnter={() => setHoveredMenu(label)}
                  onMouseLeave={() => setHoveredMenu(null)}
                >
                  <Link
                    as={RouterLink}
                    to={to}
                    px={4}                // Fast padding x
                    py={1}                // Fast padding y
                    fontWeight="bold"
                    fontSize="md"         // Fast font size
                    letterSpacing="-0.5px"
                    color={styles.linkColor}
                    _hover={{ color: styles.hoverColor, textDecoration: 'none' }}
                    transition="all 0.3s ease"
                  >
                    {label}
                  </Link>
                  {children && hoveredMenu === label && renderDropdown(children)}
                </Box>
              ))}
            </HStack>
            <NavSettings styles={styles} />
          </>
        )}
      </Flex>
    </Box>
  )
}
