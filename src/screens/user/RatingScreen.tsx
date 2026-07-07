// import React, { useState } from 'react';
// import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
// import { useNavigation } from '@react-navigation/native';
// import { useRequestStore } from '../../store/requestStore';
// import { colors, font } from '../../utils/theme';

// const QUICK_TAGS = ['Fast arrival', 'Professional', 'Fair price', 'Good tools', 'Friendly'];

// export default function RatingScreen() {
//   const navigation = useNavigation<any>();
//   const activeRequest = useRequestStore((s) => s.activeRequest);
//   const provider = activeRequest?.provider;

//   const [rating, setRating] = useState(4);
//   const [selectedTags, setSelectedTags] = useState<string[]>(['Fast arrival', 'Professional']);
//   const [note, setNote] = useState('');

//   const toggleTag = (tag: string) => {
//     setSelectedTags((prev) => prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]);
//   };

//   const submit = () => {
//     navigation.navigate('JobDone');
//   };

//   return (
//     <View style={{ flex: 1, backgroundColor: '#1A1A1A' }}>
//       <View style={styles.header}>
//         <View style={styles.avatar}>
//           <Text style={styles.avatarText}>{provider?.initials ?? 'C'}</Text>
//         </View>
//         <Text style={styles.name}>{provider?.name ?? 'Chidi Tyres'}</Text>
//         <Text style={styles.role}>Vulcanizer · Job completed ✓</Text>
//       </View>

//       <View style={styles.body}>
//         <Text style={styles.question}>How was your experience?</Text>

//         <View style={styles.starsRow}>
//           {[1, 2, 3, 4, 5].map((s) => (
//             <TouchableOpacity key={s} onPress={() => setRating(s)}>
//               <Text style={[styles.star, s <= rating && styles.starActive]}>⭐</Text>
//             </TouchableOpacity>
//           ))}
//         </View>

//         <View style={styles.tagsRow}>
//           {QUICK_TAGS.map((tag) => {
//             const sel = selectedTags.includes(tag);
//             return (
//               <TouchableOpacity key={tag} onPress={() => toggleTag(tag)} style={[styles.tag, sel && styles.tagSel]}>
//                 <Text style={[styles.tagText, sel && styles.tagTextSel]}>{tag}</Text>
//               </TouchableOpacity>
//             );
//           })}
//         </View>

//         <View style={styles.noteBox}>
//           <Text style={styles.noteLabel}>Leave a note (optional)</Text>
//           <TextInput
//             value={note}
//             onChangeText={setNote}
//             placeholder="Great work, arrived quickly…"
//             placeholderTextColor="#444"
//             style={styles.noteInput}
//             multiline
//           />
//         </View>

//         <TouchableOpacity onPress={submit} style={styles.cta} activeOpacity={0.85}>
//           <Text style={styles.ctaText}>Submit Rating →</Text>
//         </TouchableOpacity>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   header: { backgroundColor: colors.black, paddingTop: 60, paddingBottom: 24, alignItems: 'center', borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
//   avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
//   avatarText: { fontSize: 28, fontFamily: font.extrabold, color: colors.black },
//   name: { fontSize: 20, fontFamily: font.bold, color: '#fff' },
//   role: { fontSize: 13, color: '#999', marginTop: 2 },
//   body: { flex: 1, padding: 24, gap: 20 },
//   question: { fontSize: 16, fontFamily: font.bold, color: '#fff', textAlign: 'center' },
//   starsRow: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
//   star: { fontSize: 40, opacity: 0.25 },
//   starActive: { opacity: 1 },
//   tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
//   tag: { backgroundColor: '#222', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8 },
//   tagSel: { backgroundColor: 'rgba(0,200,83,0.15)', borderWidth: 1, borderColor: 'rgba(0,200,83,0.3)' },
//   tagText: { fontSize: 13, fontFamily: font.semibold, color: '#999' },
//   tagTextSel: { color: colors.green },
//   noteBox: { backgroundColor: '#222', borderRadius: 14, padding: 14 },
//   noteLabel: { fontSize: 12, color: '#666', marginBottom: 6 },
//   noteInput: { fontSize: 14, color: '#fff', fontFamily: font.medium, minHeight: 40 },
//   cta: { backgroundColor: colors.green, borderRadius: 14, paddingVertical: 18, alignItems: 'center' },
//   ctaText: { color: colors.black, fontSize: 16, fontFamily: font.extrabold },
// });



import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../../store/authStore';
import { useRequestStore } from '../../store/requestStore';
import { SERVICE_META } from '../../utils/dummyData';
import { colors, font } from '../../utils/theme';

const QUICK_TAGS = ['Fast arrival', 'Professional', 'Fair price', 'Good tools', 'Friendly'];

export default function RatingScreen() {
  const navigation    = useNavigation<any>();
  const token         = useAuthStore((s) => s.token);
  const activeRequest = useRequestStore((s) => s.activeRequest);
  const submitRating  = useRequestStore((s) => s.submitRating);
  const resetRequest  = useRequestStore((s) => s.resetRequest);
  const isLoading     = useRequestStore((s) => s.isLoading);

  const provider     = activeRequest?.providerId;
  const serviceType  = activeRequest?.serviceType ?? 'mechanic';
  const meta         = SERVICE_META[serviceType];

  const [rating,       setRating]       = useState(4);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [note,         setNote]         = useState('');

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = async () => {
    if (!token || !activeRequest?._id || !provider?._id) {
      navigation.navigate('JobDone');
      return;
    }

    try {
      await submitRating(token, {
        requestId:  activeRequest._id,
        providerId: provider._id,
        rating,
        tags:       selectedTags,
        comment:    note,
      });
      resetRequest();
      navigation.navigate('JobDone');
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#1A1A1A' }}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {provider?.businessName?.charAt(0) ?? '?'}
          </Text>
        </View>
        <Text style={styles.name}>{provider?.businessName ?? 'Provider'}</Text>
        <Text style={styles.role}>{meta.label} · Job completed ✓</Text>
      </View>

      <View style={styles.body}>
        <Text style={styles.question}>How was your experience?</Text>

        <View style={styles.starsRow}>
          {[1, 2, 3, 4, 5].map((s) => (
            <TouchableOpacity key={s} onPress={() => setRating(s)}>
              <Text style={[styles.star, s <= rating && styles.starActive]}>⭐</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.tagsRow}>
          {QUICK_TAGS.map((tag) => {
            const sel = selectedTags.includes(tag);
            return (
              <TouchableOpacity
                key={tag}
                onPress={() => toggleTag(tag)}
                style={[styles.tag, sel && styles.tagSel]}
              >
                <Text style={[styles.tagText, sel && styles.tagTextSel]}>{tag}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.noteBox}>
          <Text style={styles.noteLabel}>Leave a note (optional)</Text>
          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="Great work, arrived quickly…"
            placeholderTextColor="#444"
            style={styles.noteInput}
            multiline
          />
        </View>

        <TouchableOpacity
          onPress={handleSubmit}
          style={[styles.cta, isLoading && { opacity: 0.7 }]}
          activeOpacity={0.85}
          disabled={isLoading}
        >
          {isLoading
            ? <ActivityIndicator color={colors.black} />
            : <Text style={styles.ctaText}>Submit Rating →</Text>
          }
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: colors.black, paddingTop: 60, paddingBottom: 24, alignItems: 'center', borderBottomLeftRadius: 28, borderBottomRightRadius: 28 },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.green, alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { fontSize: 28, fontFamily: font.extrabold, color: colors.black },
  name: { fontSize: 20, fontFamily: font.bold, color: '#fff' },
  role: { fontSize: 13, color: '#999', marginTop: 2 },
  body: { flex: 1, padding: 24, gap: 20 },
  question: { fontSize: 16, fontFamily: font.bold, color: '#fff', textAlign: 'center' },
  starsRow: { flexDirection: 'row', justifyContent: 'center', gap: 8 },
  star: { fontSize: 40, opacity: 0.25 },
  starActive: { opacity: 1 },
  tagsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  tag: { backgroundColor: '#222', borderRadius: 20, paddingHorizontal: 16, paddingVertical: 8 },
  tagSel: { backgroundColor: 'rgba(0,200,83,0.15)', borderWidth: 1, borderColor: 'rgba(0,200,83,0.3)' },
  tagText: { fontSize: 13, fontFamily: font.semibold, color: '#999' },
  tagTextSel: { color: colors.green },
  noteBox: { backgroundColor: '#222', borderRadius: 14, padding: 14 },
  noteLabel: { fontSize: 12, color: '#666', marginBottom: 6 },
  noteInput: { fontSize: 14, color: '#fff', fontFamily: font.medium, minHeight: 40 },
  cta: { backgroundColor: colors.green, borderRadius: 14, paddingVertical: 18, alignItems: 'center' },
  ctaText: { color: colors.black, fontSize: 16, fontFamily: font.extrabold },
});