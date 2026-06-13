import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity, Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  BookOpen, Lightbulb, GraduationCap,
  ChevronLeft, Play, Clock,
  Sparkles, Award, Brain, Users, Activity,
  Search
} from 'lucide-react-native';
import Animated, { FadeInDown, FadeInRight } from 'react-native-reanimated';
import { useAcademy } from './useAcademy';
import { styles as s } from './AcademyScreen.styles';
import { theme } from '../../theme';

const C = theme.colors;

const MEDICAL_CASES = [
  {
    id: 1,
    key: 'alzheimer',
    title: "Alzheimer's Care",
    subtitle: 'Understanding the journey',
    icon: <Brain size={24} color={C.white} />,
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=2000',
    color: '#3b82f6',
    category: 'NEUROLOGY',
    reasons: 'Genetics, lifestyle factors, and aging.',
    symptoms: 'Memory loss, confusion, mood swings.',
    handling: 'Consistent routine, social engagement, medication monitoring.'
  },
  {
    id: 2,
    key: 'down',
    title: 'Down Syndrome',
    subtitle: 'Celebrating uniqueness',
    icon: <Users size={24} color={C.white} />,
    image: 'https://images.unsplash.com/photo-1581594549595-35e6edca7a48?q=80&w=2070',
    color: '#f97316',
    category: 'GENETICS',
    reasons: 'Trisomy 21 (extra chromosome).',
    symptoms: 'Developmental delays, distinct facial features.',
    handling: 'Early intervention, speech therapy, inclusive education.'
  },
  {
    id: 3,
    key: 'autism',
    title: 'Autism Spectrum',
    subtitle: 'Diverse perspectives',
    icon: <Activity size={24} color={C.white} />,
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=2070',
    color: '#10b981',
    category: 'BEHAVIORAL',
    reasons: 'Brain development differences.',
    symptoms: 'Social challenges, repetitive behaviors.',
    handling: 'Behavioral therapy, communication tools, sensory support.'
  }
];

const DAILY_TIPS = [
  { title: 'Hydration Goal', content: 'Drink at least 8 glasses of water today for better focus.', icon: <Lightbulb size={20} color={C.secondary} />, bg: '#fff7ed' },
  { title: 'Mindful Minute', content: 'Take 60 seconds to breathe deeply and reset your stress level.', icon: <Sparkles size={20} color={C.primary} />, bg: '#eff6ff' },
  { title: 'Vitamin D', content: 'Get 15 minutes of early morning sunlight to boost mood.', icon: <Award size={20} color={C.green} />, bg: '#f0fdf4' },
];

export default function AcademyScreen() {
  const {
    router,
    activeTab,
    selectedCase,
    setSelectedCase,
    handleCaseSelect,
    handleTabSelect,
  } = useAcademy();

  const renderTab = (id: 'encyclopedia' | 'tips' | 'courses', label: string, icon: any) => {
    const active = activeTab === id;
    const Icon = icon;
    return (
      <TouchableOpacity
        style={[s.tab, active && s.tabActive]}
        onPress={() => handleTabSelect(id)}
      >
        <Icon size={16} color={active ? C.white : C.slate400} />
        <Text style={[s.tabText, active && s.tabTextActive]}>{label}</Text>
      </TouchableOpacity>
    );
  };

  if (selectedCase) {
    return (
      <SafeAreaView style={s.container}>
        <ScrollView style={s.scroll} showsVerticalScrollIndicator={false}>
          <View style={s.detailHeader}>
            <TouchableOpacity onPress={() => setSelectedCase(null)} style={s.backBtn}>
              <ChevronLeft size={24} color={C.slate900} />
            </TouchableOpacity>
            <Text style={s.detailHeaderTitle}>Case Detail</Text>
            <View style={{ width: 44 }} />
          </View>

          <Image source={{ uri: selectedCase.image }} style={s.detailImage} />

          <View style={s.detailContent}>
            <View style={[s.detailIcon, { backgroundColor: selectedCase.color }]}>
              {selectedCase.icon}
            </View>
            <Text style={s.detailCategory}>{selectedCase.category}</Text>
            <Text style={s.detailTitle}>{selectedCase.title}</Text>
            <Text style={s.detailSub}>{selectedCase.subtitle}</Text>

            <View style={s.infoSection}>
              <Text style={s.infoTitle}>Causes & Reasons</Text>
              <Text style={s.infoText}>{selectedCase.reasons}</Text>
            </View>

            <View style={s.infoSection}>
              <Text style={[s.infoTitle, { color: C.secondary }]}>Common Symptoms</Text>
              <Text style={s.infoText}>{selectedCase.symptoms}</Text>
            </View>

            <View style={s.handlingCard}>
              <View style={s.handlingHeader}>
                <Award size={20} color={C.primary} />
                <Text style={s.handlingTitle}>Care & Handling</Text>
              </View>
              {selectedCase.handling.split(',').map((step: string, i: number) => (
                <View key={i} style={s.stepRow}>
                  <View style={s.stepNum}><Text style={s.stepNumText}>{i + 1}</Text></View>
                  <Text style={s.stepText}>{step.trim()}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.container}>
      {/* Header */}
      <View style={s.header}>
        <TouchableOpacity onPress={() => router.back()} style={s.backBtn}>
          <ChevronLeft size={24} color={C.slate900} />
        </TouchableOpacity>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={s.headerTitle}>Sanad Academy</Text>
          <Text style={s.headerSub}>Learn, Grow, and Support</Text>
        </View>
        <TouchableOpacity style={s.searchBtn}>
          <Search size={20} color={C.slate900} />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <View style={s.tabBar}>
        {renderTab('encyclopedia', 'Library', BookOpen)}
        {renderTab('tips', 'Daily Tips', Lightbulb)}
        {renderTab('courses', 'Academy', GraduationCap)}
      </View>

      {/* Main Content */}
      <ScrollView style={s.scroll} showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 40 }}>

        {activeTab === 'encyclopedia' && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Medical Encyclopedia</Text>
            {MEDICAL_CASES.map((item, idx) => (
              <Animated.View key={item.id} entering={FadeInDown.delay(idx * 100)}>
                <TouchableOpacity style={s.caseCard} onPress={() => handleCaseSelect(item)}>
                  <Image source={{ uri: item.image }} style={s.caseImage} />
                  <View style={s.caseOverlay}>
                    <View style={s.caseBadge}>
                      <Text style={s.caseBadgeText}>Verified</Text>
                    </View>
                    <View>
                      <Text style={s.caseCatText}>{item.category}</Text>
                      <Text style={s.caseTitleText}>{item.title}</Text>
                    </View>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        )}

        {activeTab === 'tips' && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Today{"'"}s Health Tips</Text>
            {DAILY_TIPS.map((tip, idx) => (
              <Animated.View key={idx} entering={FadeInRight.delay(idx * 100)}>
                <View style={s.tipCard}>
                  <View style={[s.tipIcon, { backgroundColor: tip.bg }]}>{tip.icon}</View>
                  <View style={{ flex: 1 }}>
                    <Text style={s.tipTitle}>{tip.title}</Text>
                    <Text style={s.tipContent}>{tip.content}</Text>
                  </View>
                </View>
              </Animated.View>
            ))}

            <View style={s.proCard}>
              <Sparkles size={32} color={C.white} />
              <View style={{ flex: 1 }}>
                <Text style={s.proTitle}>Personalized Guidance</Text>
                <Text style={s.proDesc}>Upgrade to Premium for custom care plans tailored to your specific case.</Text>
              </View>
            </View>
          </View>
        )}

        {activeTab === 'courses' && (
          <View style={s.section}>
            <Text style={s.sectionTitle}>Education & Courses</Text>
            <TouchableOpacity style={s.courseCard}>
              <Image source={{ uri: 'https://images.unsplash.com/photo-1576091160550-2173bdb999ef?q=80&w=2000' }} style={s.courseImg} />
              <View style={s.courseInfo}>
                <Text style={s.courseTag}>COURSE</Text>
                <Text style={s.courseTitle}>Caregiving Essentials 101</Text>
                <View style={s.courseMeta}>
                  <Clock size={12} color={C.slate400} />
                  <Text style={s.courseMetaText}>4 Hours</Text>
                  <View style={s.metaDot} />
                  <Text style={s.courseMetaText}>Certified</Text>
                </View>
              </View>
              <View style={s.playBtn}>
                <Play size={20} color={C.white} fill={C.white} />
              </View>
            </TouchableOpacity>

            <View style={s.certSection}>
              <Award size={40} color={C.primary} />
              <Text style={s.certTitle}>Get Professional Certificates</Text>
              <Text style={s.certDesc}>Complete courses and get verified certificates recognized by health institutions.</Text>
              <TouchableOpacity style={s.certBtn}>
                <Text style={s.certBtnText}>Browse Catalog</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

      </ScrollView>
    </SafeAreaView>
  );
}
