import * as React from "react";
import {
  Box,
  Container,
  Flex,
  Grid,
  Link,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next/pages";

const Footer = () => {
  const { t } = useTranslation();
  const router = useRouter();
  const year = new Date().getFullYear();

  // The section anchors only exist on the home page; elsewhere they
  // need the page in front of the hash or the link does nothing.
  const sectionHref = (id: string) =>
    router.pathname === "/" ? `#${id}` : `/#${id}`;

  const links = [
    { href: sectionHref("aboutUs"), label: t("About us") },
    { href: sectionHref("services"), label: t("Services") },
    { href: sectionHref("platform"), label: t("Platform") },
    { href: sectionHref("products"), label: t("Products") },
    { href: sectionHref("custom"), label: t("Custom") },
    { href: sectionHref("downloads"), label: t("Downloads") },
    { href: sectionHref("contact"), label: t("Contact") },
  ];

  return (
    <Box as="footer" bg="ink.900" color="whiteAlpha.800">
      <Container maxW="6xl" py={{ base: 12, md: 16 }}>
        <Grid templateColumns={{ base: "1fr", md: "1.4fr 1fr 1fr" }} gap={10}>
          <Box>
            <Flex
              asChild
              display="inline-flex"
              align="center"
              _hover={{ textDecoration: "none", opacity: 0.9 }}
            >
              <a href="#hero">
                <img
                  src="/svg/BMGK-plain.svg"
                  alt="BMGK.tech"
                  width={66}
                  height={30}
                  style={{
                    height: 30,
                    width: "auto",
                    filter: "brightness(1.8) saturate(1.2)",
                  }}
                />
              </a>
            </Flex>
            <Text mt={5} maxW="xs" fontSize="sm" lineHeight="tall">
              {t("Footer tagline")}
            </Text>
          </Box>

          <Box>
            <Text
              fontSize="xs"
              fontWeight={700}
              letterSpacing="0.08em"
              textTransform="uppercase"
              color="whiteAlpha.600"
              mb={4}
            >
              {t("Navigation")}
            </Text>
            <Stack gap={2.5}>
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  fontSize="sm"
                  color="whiteAlpha.800"
                  _hover={{ color: "white", textDecoration: "none" }}
                >
                  {link.label}
                </Link>
              ))}
            </Stack>
          </Box>

          <Box>
            <Text
              fontSize="xs"
              fontWeight={700}
              letterSpacing="0.08em"
              textTransform="uppercase"
              color="whiteAlpha.600"
              mb={4}
            >
              {t("Contact")}
            </Text>
            <Stack gap={3} align="flex-start">
              <Link
                href={`mailto:${t("Company email")}`}
                fontSize="sm"
                color="whiteAlpha.800"
                _hover={{ color: "white", textDecoration: "none" }}
              >
                {t("Company email")}
              </Link>
              <Flex
                asChild
                align="center"
                justify="center"
                boxSize="10"
                borderRadius="full"
                bg="white"
                _hover={{ opacity: 0.9 }}
              >
                <a
                  href="https://www.linkedin.com/company/bmgk/?viewAsMember=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <img
                    src="/svg/linkedin.svg"
                    alt=""
                    width={18}
                    height={18}
                    style={{ width: 18, height: 18 }}
                  />
                </a>
              </Flex>
            </Stack>
          </Box>
        </Grid>

        <Separator my={10} borderColor="whiteAlpha.200" />

        <Flex
          direction={{ base: "column", sm: "row" }}
          justify="space-between"
          align={{ base: "flex-start", sm: "center" }}
          gap={2}
          fontSize="sm"
          color="whiteAlpha.600"
        >
          <Text>
            © {year} {t("BMGK TM")}. {t("All rights reserved")}
          </Text>
          <Text>{t("Footer note")}</Text>
        </Flex>
      </Container>
    </Box>
  );
};

export default Footer;
