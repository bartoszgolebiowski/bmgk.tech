import * as React from "react";
import {
  Box,
  Button,
  Container,
  Drawer,
  Flex,
  HStack,
  IconButton,
  Link,
  Stack,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next/pages";

import LanguageSelect from "../../components/LanguageSelect";
import { MenuIcon, CloseIcon } from "../../components/Icons";
import useActiveSection from "../../utils/hooks/useActiveSection";
import useScrolled from "../../utils/hooks/useScrolled";

const SECTION_IDS = [
  "hero",
  "aboutUs",
  "services",
  "platform",
  "products",
  "custom",
  "downloads",
  "contact",
];

type NavLink = {
  id: string;
  href: string;
  label: string;
  external?: boolean;
};

const Header = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const { open, onOpen, onClose, setOpen } = useDisclosure();
  const scrolled = useScrolled();
  const active = useActiveSection(SECTION_IDS);

  // The section anchors only exist on the home page; elsewhere they
  // need the page in front of the hash or the link does nothing.
  const sectionHref = (id: string) =>
    router.pathname === "/" ? `#${id}` : `/#${id}`;

  const links = React.useMemo<NavLink[]>(
    () => [
      { id: "aboutUs", href: sectionHref("aboutUs"), label: t("About us") },
      { id: "services", href: sectionHref("services"), label: t("Services") },
      { id: "platform", href: sectionHref("platform"), label: t("Platform") },
      { id: "products", href: sectionHref("products"), label: t("Products") },
      { id: "custom", href: sectionHref("custom"), label: t("Custom") },
      { id: "downloads", href: sectionHref("downloads"), label: t("Downloads") },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [t, router.pathname]
  );

  const linkStyles = (isActive: boolean) => ({
    px: 3,
    py: 2,
    borderRadius: "full",
    fontSize: "sm",
    fontWeight: 600,
    color: isActive ? "white" : "whiteAlpha.800",
    bg: isActive ? "brand.500" : "transparent",
    transition: "background-color .15s ease, color .15s ease",
    _focusVisible: {
      outline: "3px solid",
      outlineColor: "brand.400",
      outlineOffset: "2px",
    },
    _hover: {
      color: "white",
      bg: isActive ? "brand.400" : "whiteAlpha.100",
      textDecoration: "none",
    },
  });

  return (
    <React.Fragment>
      <Box
        as="header"
        position="fixed"
        top="0"
        left="0"
        right="0"
        zIndex={1100}
        borderBottomWidth="1px"
        borderColor={scrolled ? "whiteAlpha.200" : "whiteAlpha.100"}
        bg={scrolled ? "rgba(7, 16, 24, 0.96)" : "rgba(7, 16, 24, 0.84)"}
        boxShadow={scrolled ? "0 18px 50px -28px rgba(0, 0, 0, 0.9)" : "none"}
        css={{ backdropFilter: "saturate(180%) blur(14px)" }}
        transition="background-color .2s ease, box-shadow .2s ease, border-color .2s ease"
      >
        <Container maxW="6xl">
          <Flex align="center" justify="space-between" h={{ base: 16, md: 20 }}>
            <Link
              href="#hero"
              aria-label="BMGK.tech home"
              display="inline-flex"
              alignItems="center"
              _hover={{ textDecoration: "none" }}
            >
              <img
                src="/svg/BMGK-plain.svg"
                alt="BMGK.tech"
                width={71}
                height={32}
                style={{
                  height: 32,
                  width: "auto",
                  // Keep the brand green, just lift it for the dark header.
                  filter: "brightness(1.8) saturate(1.2)",
                }}
              />
              <Box
                boxSize="2"
                ml={3}
                borderRadius="full"
                bg="brand.400"
                boxShadow="0 0 0 4px rgba(102, 187, 106, 0.14)"
              />
            </Link>

            <HStack
              as="nav"
              aria-label={t("Main navigation")}
              gap={1}
              display={{ base: "none", lg: "flex" }}
            >
              {links.map((link) => {
                const isActive = active === link.id;

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    {...linkStyles(isActive)}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </HStack>

            <HStack gap={{ base: 2, md: 3 }}>
              <Box display={{ base: "none", md: "block" }}>
                <LanguageSelect tone="dark" />
              </Box>

              <Button
                asChild
                display={{ base: "none", md: "inline-flex" }}
                size="sm"
                px={5}
                h="10"
                bg="brand.600"
                color="white"
                borderRadius="full"
                _hover={{ bg: "brand.500", textDecoration: "none" }}
              >
                <a href={sectionHref("contact")}>{t("Contact")}</a>
              </Button>

              <IconButton
                display={{ base: "inline-flex", lg: "none" }}
                aria-label={t("Open menu")}
                aria-expanded={open}
                variant="outline"
                borderColor="whiteAlpha.300"
                color="white"
                borderRadius="full"
                _hover={{ bg: "whiteAlpha.100", borderColor: "whiteAlpha.500" }}
                onClick={onOpen}
              >
                <MenuIcon width={20} height={20} />
              </IconButton>
            </HStack>
          </Flex>
        </Container>
      </Box>

      <Drawer.Root
        open={open}
        onOpenChange={(details) => setOpen(details.open)}
        placement="end"
        size="sm"
      >
        <Drawer.Backdrop />
        <Drawer.Positioner>
          <Drawer.Content>
            <Drawer.CloseTrigger asChild>
              <IconButton
                aria-label={t("Close menu")}
                variant="ghost"
                size="sm"
                position="absolute"
                top="3"
                right="3"
                zIndex={1}
              >
                <CloseIcon width={18} height={18} />
              </IconButton>
            </Drawer.CloseTrigger>
            <Drawer.Header borderBottomWidth="1px" borderColor="ink.100">
              <Drawer.Title>
                <img
                  src="/svg/BMGK-plain.svg"
                  alt="BMGK.tech"
                  width={62}
                  height={28}
                  style={{ height: 28, width: "auto" }}
                />
              </Drawer.Title>
            </Drawer.Header>
            <Drawer.Body>
              <Stack as="nav" aria-label={t("Main navigation")} gap={1} mt={4}>
                {([
                  ...links,
                  { id: "contact", href: sectionHref("contact"), label: t("Contact") },
                ] as NavLink[]).map((link) => {
                  const isActive = active === link.id;

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      _focusVisible={{
                        outline: "3px solid",
                        outlineColor: "brand.400",
                        outlineOffset: "2px",
                      }}
                      {...(link.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : { onClick: onClose })}
                      px={4}
                      py={3}
                      borderRadius="xl"
                      fontSize="lg"
                      fontWeight={600}
                      color={isActive ? "brand.700" : "ink.800"}
                      bg={isActive ? "brand.50" : "transparent"}
                      _hover={{
                        bg: "brand.50",
                        color: "brand.700",
                        textDecoration: "none",
                      }}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </Stack>

              <Box mt={8}>
                <Text
                  fontSize="xs"
                  fontWeight={700}
                  letterSpacing="0.08em"
                  textTransform="uppercase"
                  color="ink.500"
                  mb={3}
                >
                  {t("Language")}
                </Text>
                <LanguageSelect onChange={onClose} />
              </Box>
            </Drawer.Body>
            <Drawer.Footer borderTopWidth="1px" borderColor="ink.100">
              <Button
                asChild
                w="100%"
                bg="brand.600"
                color="white"
                borderRadius="full"
                _hover={{ bg: "brand.700" }}
              >
                <a href={sectionHref("contact")} onClick={onClose}>
                  {t("Contact")}
                </a>
              </Button>
            </Drawer.Footer>
          </Drawer.Content>
        </Drawer.Positioner>
      </Drawer.Root>
    </React.Fragment>
  );
};

export default Header;
