import React, { useState } from 'react';
import {
    AppShell,
    Container,
    Group,
    Button,
    Text,
    Title,
    Image,
    SimpleGrid,
    Card,
    Badge,
    Stack,
    ActionIcon,
    useMantineTheme,
    Box,
    Overlay,
    Center,
    useMantineColorScheme,
    Modal,
    Avatar,
    Divider,
    List,
    Grid,
} from '@mantine/core';
import { useDisclosure, useWindowScroll } from '@mantine/hooks';
import {
    ShoppingCart,
    Search,
    Instagram,
    Facebook,
    Mail,
    Phone,
    MapPin,
    Star,
    ArrowRight,
    Sun,
    Moon,
    CheckCircle,
    Clock,
    ChevronRight,
    Quote,
    Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// 2026-02-01 15:15:00 - Jeju Tangerine Market Detail Version

const products = [
    {
        id: 1,
        name: '프리미엄 노지 감귤 (5kg)',
        price: 24900,
        tag: 'BEST',
        image: '/product1.png',
        desc: '제주 햇살을 가득 머금은 달콤 상큼한 노지 감귤입니다. 일교차가 큰 노지에서 자라 당도가 매우 높습니다.',
        features: ['당도 12Brix 이상', '무왁스/무광택', '신선한 당일수확'],
        reviews: 128
    },
    {
        id: 2,
        name: '명품 고당도 한라봉 (3kg)',
        price: 38000,
        tag: 'NEW',
        image: '/box.png',
        desc: '하나만 먹어도 입안 가득 퍼지는 진한 달콤함! 명절 선물이나 소중한 분들께 보낼 선물로 최고입니다.',
        features: ['제주 서귀포산', '개별 완충 포장', '특A급 품질'],
        reviews: 85
    },
    {
        id: 3,
        name: '제주 청정 천혜향 (3kg)',
        price: 42000,
        tag: 'PREMIUM',
        image: '/product1.png',
        desc: '하늘이 내린 향기라 불리는 최고급 제주 과일입니다. 얇은 껍질과 풍부한 과즙이 특징입니다.',
        features: ['고급스러운 향기', '부드러운 식감', '비타민C 풍부'],
        reviews: 64
    }
];

const testimonials = [
    { name: '김지현', role: '주부', content: '귤이 정말 달고 싱싱해요. 아이들이 너무 좋아해서 일주일만에 다 먹었네요!', avatar: 'KJ' },
    { name: '이민호', role: '직장인', content: '부모님 선물로 드렸는데 너무 상태가 좋다고 칭찬받았습니다. 포장도 꼼꼼해서 안심했어요.', avatar: 'LM' },
    { name: 'Sarah J.', role: 'Traveler', content: "The best tangerines I have ever tasted. Jeju's sunshine in every bite!", avatar: 'SJ' }
];

export default function App() {
    const [scroll] = useWindowScroll();
    const theme = useMantineTheme();
    const { colorScheme, toggleColorScheme } = useMantineColorScheme();
    const [cartCount, setCartCount] = useState(0);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [modalOpened, { open, close }] = useDisclosure(false);

    const isScrolled = scroll.y > 50;

    const handleProductClick = (product) => {
        setSelectedProduct(product);
        open();
    };

    const addToCartWithAnimation = (e) => {
        e.stopPropagation();
        setCartCount(c => c + 1);
    };

    return (
        <AppShell header={{ height: 70 }}>
            {/* Header with Detail Refinements */}
            <AppShell.Header
                className="glass-header"
                style={{
                    backgroundColor: isScrolled ? (colorScheme === 'dark' ? 'rgba(26, 27, 30, 0.8)' : 'rgba(255, 255, 255, 0.8)') : 'transparent',
                    borderBottom: isScrolled ? `1px solid ${colorScheme === 'dark' ? theme.colors.dark[4] : theme.colors.gray[2]}` : 'none',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
                withBorder={false}
            >
                <Container size="xl" h="100%">
                    <Group justify="space-between" h="100%">
                        <Group gap="xs">
                            <Text span style={{ fontSize: 30 }}>🍊</Text>
                            <Text size="xl" fw={900} className="gradient-text" style={{ fontSize: 26, letterSpacing: -1 }}>
                                JEJU GYUL
                            </Text>
                        </Group>

                        <Group gap="xl" visibleFrom="sm">
                            {['브랜드스토리', '전체상품', '산지소식', '커뮤니티'].map((item) => (
                                <Text
                                    key={item}
                                    fw={600}
                                    style={{ cursor: 'pointer', transition: 'color 0.2s' }}
                                    size="sm"
                                    className="hover-orange"
                                    onClick={() => {
                                        const id = item === '브랜드스토리' ? 'story' : item === '전체상품' ? 'products' : null;
                                        if (id) {
                                            document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                                        } else {
                                            alert(`${item} 페이지 준비 중입니다!`);
                                        }
                                    }}
                                >
                                    {item}
                                </Text>
                            ))}
                        </Group>

                        <Group gap="md">
                            <ActionIcon variant="transparent" color={isScrolled ? "gray" : "white"} size="lg" onClick={() => toggleColorScheme()}>
                                {colorScheme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                            </ActionIcon>
                            <Box style={{ position: 'relative' }}>
                                <ActionIcon variant="filled" color="orange" size="xl" radius="xl" style={{ boxShadow: '0 4px 10px rgba(255, 146, 43, 0.3)' }}>
                                    <ShoppingCart size={22} />
                                </ActionIcon>
                                <AnimatePresence mode="wait">
                                    {cartCount > 0 && (
                                        <motion.div
                                            key={cartCount}
                                            initial={{ scale: 0.5, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            exit={{ scale: 0.5, opacity: 0 }}
                                            style={{ position: 'absolute', top: -5, right: -5, zIndex: 10 }}
                                        >
                                            <Badge size="xs" circle color="red" style={{ border: '2px solid white' }}>
                                                {cartCount}
                                            </Badge>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </Box>
                        </Group>
                    </Group>
                </Container>
            </AppShell.Header>

            <AppShell.Main p={0}>
                {/* Dynamic Hero Section */}
                <Box style={{ position: 'relative', height: '90vh', minHeight: 600, overflow: 'hidden' }}>
                    <Image src="/hero.png" height="100%" style={{ objectFit: 'cover' }} />
                    <Overlay gradient="linear-gradient(180deg, rgba(0, 0, 0, 0.4) 0%, rgba(0, 0, 0, 0.8) 100%)" opacity={0.6} zIndex={1} />

                    <Container size="xl" h="100%" style={{ position: 'relative', zIndex: 2 }}>
                        <Center h="100%">
                            <Stack align="center" gap="xl">
                                <Badge color="orange" size="lg" variant="filled" radius="sm">JEJU DIRECT DELIVERY</Badge>

                                <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
                                    <Title order={1} c="white" ta="center" style={{ fontSize: 'clamp(3rem, 10vw, 6rem)', fontWeight: 900, lineHeight: 1 }}>
                                        햇살 가득 <br />
                                        <Text span className="gradient-text" inherit>제주의 맛</Text>
                                    </Title>
                                </motion.div>

                                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 1 }}>
                                    <Text c="gray.3" ta="center" size="xl" maw={700} fw={400} style={{ opacity: 0.9 }}>
                                        1,200시간의 따뜻한 제주 햇살과 돌담 사이 부는 해풍이 빚어낸 <br />
                                        세상에서 가장 달콤한 기록, 감귤마켓에서 만나보세요.
                                    </Text>
                                </motion.div>

                                <Group gap="lg" mt="xl">
                                    <Button
                                        size="xl"
                                        radius="md"
                                        color="orange"
                                        h={60}
                                        px={40}
                                        style={{ fontSize: 18 }}
                                        onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                                    >
                                        쇼핑 바로가기
                                    </Button>
                                    <Button
                                        size="xl"
                                        radius="md"
                                        variant="white"
                                        h={60}
                                        px={40}
                                        style={{ fontSize: 18, color: 'black' }}
                                        onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
                                    >
                                        제주이야기
                                    </Button>
                                </Group>
                            </Stack>
                        </Center>
                    </Container>

                    <Box style={{ position: 'absolute', bottom: 30, left: 0, right: 0, zIndex: 2 }}>
                        <Center>
                            <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
                                <Text color="white" size="xs" fw={700} style={{ textTransform: 'uppercase', letterSpacing: 2 }}>Scroll Explore</Text>
                            </motion.div>
                        </Center>
                    </Box>
                </Box>

                {/* Brand Soul - Detail Section */}
                <Container id="story" size="xl" py={120}>
                    <Grid align="center" gutter={80}>
                        <Grid.Col span={{ base: 12, md: 6 }}>
                            <motion.div whileHover={{ scale: 1.02 }} transition={{ duration: 0.5 }}>
                                <Box style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}>
                                    <Image src="/story.png" radius="lg" />
                                    <Overlay color="orange" opacity={0.1} />
                                </Box>
                            </motion.div>
                        </Grid.Col>
                        <Grid.Col span={{ base: 12, md: 6 }}>
                            <Stack gap="lg">
                                <Text color="orange" fw={800} size="sm" style={{ letterSpacing: 3, textTransform: 'uppercase' }}>Our Soul</Text>
                                <Title order={2} style={{ fontSize: '2.5rem', lineHeight: 1.2 }}>
                                    단순한 과일 그 이상의 <br />
                                    <Text span color="orange" inherit>생명력</Text>을 담았습니다.
                                </Title>
                                <Text color="dimmed" size="lg">
                                    제주 토박이 농부들의 고집스러운 철학으로 길러낸 감귤입니다.
                                    인위적인 왁싱이나 강제 착색 없이 자연이 준 모습 그대로를 식탁에 올립니다.
                                </Text>
                                <Divider my="sm" />
                                <Group>
                                    <Stack gap={0}>
                                        <Text fw={700} size="xl">1,200+</Text>
                                        <Text size="xs" color="dimmed">연간 일조시간</Text>
                                    </Stack>
                                    <Divider orientation="vertical" />
                                    <Stack gap={0}>
                                        <Text fw={700} size="xl">100%</Text>
                                        <Text size="xs" color="dimmed">제주 산지직송</Text>
                                    </Stack>
                                    <Divider orientation="vertical" />
                                    <Stack gap={0}>
                                        <Text fw={700} size="xl">0%</Text>
                                        <Text size="xs" color="dimmed">강제 착색제</Text>
                                    </Stack>
                                </Group>
                            </Stack>
                        </Grid.Col>
                    </Grid>
                </Container>

                {/* Detailed Menu - Product Cards with Hover-Lift */}
                <Box id="products" bg={colorScheme === 'dark' ? 'dark.8' : 'gray.0'} py={120}>
                    <Container size="xl">
                        <Stack align="center" mb={70}>
                            <Badge color="orange" size="lg" variant="light" radius="sm">PREMIUM LINEUP</Badge>
                            <Title order={2} style={{ fontSize: '3rem', fontWeight: 900 }}>추천 컬렉션</Title>
                            <Text c="dimmed">시즌에 가장 맛있는 과육만을 엄선했습니다.</Text>
                        </Stack>

                        <SimpleGrid cols={{ base: 1, sm: 2, lg: 3 }} spacing={40}>
                            {products.map((p) => (
                                <motion.div
                                    key={p.id}
                                    whileHover={{ y: -15 }}
                                    transition={{ type: 'spring', stiffness: 300 }}
                                    onClick={() => handleProductClick(p)}
                                >
                                    <Card
                                        radius="lg"
                                        padding="xl"
                                        shadow="xl"
                                        style={{ overflow: 'hidden', cursor: 'pointer', border: 'none' }}
                                    >
                                        <Card.Section style={{ position: 'relative' }}>
                                            <Image src={p.image} height={280} alt={p.name} transitionDuration={500} />
                                            <Box style={{ position: 'absolute', top: 20, right: 20 }}>
                                                <Badge color="orange" size="lg" variant="filled" shadow="sm">
                                                    {p.tag}
                                                </Badge>
                                            </Box>
                                        </Card.Section>

                                        <Stack mt="xl" gap="md">
                                            <Group justify="space-between">
                                                <Title order={3} size="h4" fw={700}>{p.name}</Title>
                                                <Group gap={4}>
                                                    <Star size={16} fill={theme.colors.yellow[5]} color={theme.colors.yellow[5]} />
                                                    <Text fw={700} size="sm">4.9</Text>
                                                    <Text size="xs" color="dimmed">({p.reviews})</Text>
                                                </Group>
                                            </Group>

                                            <Text size="sm" c="dimmed" lineClamp={2}>
                                                {p.desc}
                                            </Text>

                                            <Divider mt="sm" />

                                            <Group justify="space-between">
                                                <Stack gap={0}>
                                                    <Text size="xs" color="dimmed" td="line-through">₩{(p.price * 1.2).toLocaleString()}</Text>
                                                    <Text fw={900} size="24px" color="orange.6">₩{p.price.toLocaleString()}</Text>
                                                </Stack>
                                                <Button
                                                    color="orange"
                                                    radius="md"
                                                    size="lg"
                                                    onClick={(e) => {
                                                        addToCartWithAnimation(e);
                                                        alert(`${p.name}이(가) 장바구니에 담겼습니다!`);
                                                    }}
                                                    variant="light"
                                                >
                                                    <ShoppingCart size={20} />
                                                </Button>
                                            </Group>
                                        </Stack>
                                    </Card>
                                </motion.div>
                            ))}
                        </SimpleGrid>
                    </Container>
                </Box>

                {/* Testimonials - Social Proof */}
                <Container size="xl" py={120}>
                    <Stack align="center" mb={70}>
                        <Title order={2} ta="center">진심이 담긴 소비자의 <Text span color="orange" inherit>목소리</Text></Title>
                        <Text c="dimmed" ta="center">성공적인 구매를 경험한 12,000명의 리뷰가 보증합니다.</Text>
                    </Stack>

                    <SimpleGrid cols={{ base: 1, md: 3 }} spacing="xl">
                        {testimonials.map((t, i) => (
                            <Card key={i} radius="md" padding="xl" withBorder style={{ backgroundColor: 'transparent' }}>
                                <Quote size={40} color={theme.colors.orange[1]} style={{ position: 'absolute', top: 20, left: 20 }} />
                                <Stack mt="xl">
                                    <Text style={{ fontStyle: 'italic', zIndex: 1 }}>"{t.content}"</Text>
                                    <Group mt="lg">
                                        <Avatar color="orange" radius="xl">{t.avatar}</Avatar>
                                        <Stack gap={0}>
                                            <Text fw={700} size="sm">{t.name}</Text>
                                            <Text size="xs" color="dimmed">{t.role}</Text>
                                        </Stack>
                                    </Group>
                                </Stack>
                            </Card>
                        ))}
                    </SimpleGrid>
                </Container>

                {/* Footer Detail */}
                <Box bg="#101113" py={100} c="white">
                    <Container size="xl">
                        <Grid gutter={50}>
                            <Grid.Col span={{ base: 12, md: 4 }}>
                                <Title order={3} className="gradient-text" mb="lg">JEJU GYUL MARKET</Title>
                                <Text size="sm" color="gray.5" mb="xl">
                                    우리는 제주 자연의 순수함을 믿습니다. <br />
                                    가장 정직한 마음으로 신선함을 배송합니다.
                                </Text>
                                <Group gap="md">
                                    <ActionIcon size="xl" radius="xl" variant="filled" color="dark.6"><Instagram size={20} /></ActionIcon>
                                    <ActionIcon size="xl" radius="xl" variant="filled" color="dark.6"><Facebook size={20} /></ActionIcon>
                                    <ActionIcon size="xl" radius="xl" variant="filled" color="dark.6"><Mail size={20} /></ActionIcon>
                                </Group>
                            </Grid.Col>

                            <Grid.Col span={{ base: 6, md: 2 }}>
                                <Text fw={700} mb="md">SHOP</Text>
                                <Stack gap="xs">
                                    {['감귤 컬렉션', '명품 한라봉', '천혜향/레드향', '선물세트'].map(l => (
                                        <Text
                                            key={l}
                                            size="sm"
                                            color="gray.6"
                                            style={{ cursor: 'pointer' }}
                                            onClick={() => alert(`${l} 코너 준비 중입니다!`)}
                                        >
                                            {l}
                                        </Text>
                                    ))}
                                </Stack>
                            </Grid.Col>

                            <Grid.Col span={{ base: 6, md: 2 }}>
                                <Text fw={700} mb="md">SUPPORT</Text>
                                <Stack gap="xs">
                                    {['FAQ', '1:1 문의', '배송교환 안내', '이용약관'].map(l => (
                                        <Text
                                            key={l}
                                            size="sm"
                                            color="gray.6"
                                            style={{ cursor: 'pointer' }}
                                            onClick={() => alert(`${l} 고객 지원 페이지 준비 중입니다!`)}
                                        >
                                            {l}
                                        </Text>
                                    ))}
                                </Stack>
                            </Grid.Col>

                            <Grid.Col span={{ base: 12, md: 4 }}>
                                <Box bg="dark.6" p="xl" style={{ borderRadius: 15 }}>
                                    <Text fw={700} mb="xs">NEWSLETTER</Text>
                                    <Text size="xs" color="gray.5" mb="md">산지 소식과 할인 쿠폰을 받아보세요.</Text>
                                    <Group gap={0}>
                                        <input
                                            placeholder="Email address"
                                            style={{
                                                flex: 1,
                                                background: 'transparent',
                                                border: '1px solid #373A40',
                                                padding: '12px',
                                                borderRadius: '8px 0 0 8px',
                                                color: 'white',
                                                outline: 'none'
                                            }}
                                        />
                                        <Button color="orange" radius="0 8px 8px 0" h={44} onClick={() => alert('구독해주셔서 감사합니다!')}>Subscribe</Button>
                                    </Group>
                                </Box>
                            </Grid.Col>
                        </Grid>
                        <Divider my={50} color="dark.5" />
                        <Group justify="space-between">
                            <Text size="xs" color="gray.6">© 2026 JEJU GYUL MARKET. All rights reserved.</Text>
                            <Group gap="xs">
                                <Text size="xs" color="gray.6">Privacy Policy</Text>
                                <Text size="xs" color="gray.6">Terms of Service</Text>
                            </Group>
                        </Group>
                    </Container>
                </Box>
            </AppShell.Main>

            {/* Product Detail Modal */}
            <Modal
                opened={modalOpened}
                onClose={close}
                size="lg"
                radius="lg"
                overlayProps={{ blur: 5, opacity: 0.5 }}
            >
                {selectedProduct && (
                    <Grid>
                        <Grid.Col span={{ base: 12, sm: 6 }}>
                            <Image src={selectedProduct.image} radius="md" />
                        </Grid.Col>
                        <Grid.Col span={{ base: 12, sm: 6 }}>
                            <Stack>
                                <Badge color="orange" variant="light">{selectedProduct.tag}</Badge>
                                <Title order={2}>{selectedProduct.name}</Title>
                                <Text fw={900} size="28px" color="orange">₩{selectedProduct.price.toLocaleString()}</Text>
                                <Divider />
                                <Text size="sm" color="dimmed">{selectedProduct.desc}</Text>
                                <Title order={4} size="sm" mt="sm">특징</Title>
                                <List spacing="xs" size="sm" center icon={<CheckCircle size={16} color={theme.colors.green[6]} />}>
                                    {selectedProduct.features.map((f, i) => (
                                        <List.Item key={i}>{f}</List.Item>
                                    ))}
                                </List>
                                <Group mt="xl">
                                    <Button size="lg" color="orange" flex={1} onClick={() => {
                                        setCartCount(c => c + 1);
                                        alert(`${selectedProduct.name}이(가) 장바구니에 담겼습니다!`);
                                        close();
                                    }}>
                                        장바구니 담기
                                    </Button>
                                    <ActionIcon
                                        size="54px"
                                        radius="md"
                                        variant="outline"
                                        color="red"
                                        onClick={() => alert('찜 기능 준비 중입니다!')}
                                    >
                                        <Heart size={24} />
                                    </ActionIcon>
                                </Group>
                            </Stack>
                        </Grid.Col>
                    </Grid>
                )}
            </Modal>
        </AppShell>
    );
}
