import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from 'react-native';
import { database } from '../database';
import { Card } from '../components/Card';
import { Badge } from '../components/Badge';
import { EmptyState } from '../components/EmptyState';
import { colors, spacing, typography, borderRadius } from '../theme';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { Q } from '@nozbe/watermelondb';
import withObservables from '@nozbe/with-observables';

const RabbitsListScreen = ({ navigation }) => {
  const [rabbits, setRabbits] = useState([]);
  const [filteredRabbits, setFilteredRabbits] = useState([]);
  const [searchText, setSearchText] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  useEffect(() => {
    loadRabbits();
  }, []);

  useEffect(() => {
    filterRabbits();
  }, [searchText, selectedFilter, rabbits]);

  const loadRabbits = async () => {
    try {
      const rabbitsCollection = database.collections.get('rabbits');
      const allRabbits = await rabbitsCollection.query().fetch();
      setRabbits(allRabbits);
    } catch (error) {
      console.error('Erreur lors du chargement des lapins:', error);
    }
  };

  const filterRabbits = () => {
    let filtered = rabbits;

    // Filtre par recherche
    if (searchText) {
      filtered = filtered.filter(rabbit =>
        rabbit.name.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    // Filtre par catégorie
    if (selectedFilter !== 'all') {
      if (selectedFilter === 'male' || selectedFilter === 'female') {
        filtered = filtered.filter(rabbit => rabbit.sex === selectedFilter);
      } else {
        filtered = filtered.filter(rabbit => rabbit.status === selectedFilter);
      }
    }

    setFilteredRabbits(filtered);
  };

  const getStatusLabel = (status) => {
    const labels = {
      active: 'Actif',
      sold: 'Vendu',
      dead: 'Décédé',
      retired: 'Retiré',
    };
    return labels[status] || status;
  };

  const renderRabbitItem = ({ item }) => (
    <TouchableOpacity
      onPress={() => navigation.navigate('RabbitDetail', { rabbitId: item.id })}
    >
      <Card style={styles.rabbitCard}>
        <View style={styles.rabbitHeader}>
          <View style={styles.rabbitInfo}>
            <Text style={styles.rabbitName}>{item.name}</Text>
            <View style={styles.rabbitMeta}>
              <Icon
                name={item.sex === 'male' ? 'gender-male' : 'gender-female'}
                size={16}
                color={item.sex === 'male' ? colors.secondary : colors.error}
              />
              <Text style={styles.rabbitBreed}>{item.breed}</Text>
            </View>
          </View>
          <Badge label={getStatusLabel(item.status)} type={item.status} />
        </View>
        {item.notes && (
          <Text style={styles.rabbitNotes} numberOfLines={2}>
            {item.notes}
          </Text>
        )}
      </Card>
    </TouchableOpacity>
  );

  const renderFilters = () => (
    <View style={styles.filtersContainer}>
      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedFilter === 'all' && styles.filterButtonActive,
        ]}
        onPress={() => setSelectedFilter('all')}
      >
        <Text
          style={[
            styles.filterText,
            selectedFilter === 'all' && styles.filterTextActive,
          ]}
        >
          Tous
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedFilter === 'male' && styles.filterButtonActive,
        ]}
        onPress={() => setSelectedFilter('male')}
      >
        <Icon name="gender-male" size={16} color={colors.textPrimary} />
        <Text
          style={[
            styles.filterText,
            selectedFilter === 'male' && styles.filterTextActive,
          ]}
        >
          Mâles
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedFilter === 'female' && styles.filterButtonActive,
        ]}
        onPress={() => setSelectedFilter('female')}
      >
        <Icon name="gender-female" size={16} color={colors.textPrimary} />
        <Text
          style={[
            styles.filterText,
            selectedFilter === 'female' && styles.filterTextActive,
          ]}
        >
          Femelles
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[
          styles.filterButton,
          selectedFilter === 'active' && styles.filterButtonActive,
        ]}
        onPress={() => setSelectedFilter('active')}
      >
        <Text
          style={[
            styles.filterText,
            selectedFilter === 'active' && styles.filterTextActive,
          ]}
        >
          Actifs
        </Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Icon name="magnify" size={24} color={colors.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher un lapin..."
          value={searchText}
          onChangeText={setSearchText}
          placeholderTextColor={colors.textSecondary}
        />
      </View>

      {renderFilters()}

      {filteredRabbits.length === 0 ? (
        <EmptyState
          icon="🐰"
          title="Aucun lapin trouvé"
          message="Commencez par ajouter votre premier lapin à l'élevage"
          action={
            <TouchableOpacity
              style={styles.addButton}
              onPress={() => navigation.navigate('AddRabbit')}
            >
              <Icon name="plus" size={24} color={colors.surface} />
              <Text style={styles.addButtonText}>Ajouter un lapin</Text>
            </TouchableOpacity>
          }
        />
      ) : (
        <FlatList
          data={filteredRabbits}
          renderItem={renderRabbitItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.listContent}
        />
      )}

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddRabbit')}
      >
        <Icon name="plus" size={28} color={colors.surface} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    margin: spacing.m,
    paddingHorizontal: spacing.m,
    borderRadius: borderRadius.medium,
    elevation: 2,
  },
  searchInput: {
    flex: 1,
    paddingVertical: spacing.m,
    paddingHorizontal: spacing.s,
    fontSize: 16,
    color: colors.textPrimary,
  },
  filtersContainer: {
    flexDirection: 'row',
    paddingHorizontal: spacing.m,
    marginBottom: spacing.m,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.m,
    paddingVertical: spacing.s,
    marginRight: spacing.s,
    backgroundColor: colors.surface,
    borderRadius: borderRadius.full,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterButtonActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  filterText: {
    ...typography.caption,
    color: colors.textPrimary,
    marginLeft: spacing.xs,
  },
  filterTextActive: {
    color: colors.surface,
  },
  listContent: {
    padding: spacing.m,
  },
  rabbitCard: {
    marginBottom: spacing.m,
  },
  rabbitHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  rabbitInfo: {
    flex: 1,
  },
  rabbitName: {
    ...typography.h3,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  rabbitMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rabbitBreed: {
    ...typography.caption,
    color: colors.textSecondary,
    marginLeft: spacing.xs,
  },
  rabbitNotes: {
    ...typography.caption,
    color: colors.textSecondary,
    marginTop: spacing.s,
  },
  addButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.l,
    paddingVertical: spacing.m,
    borderRadius: borderRadius.medium,
  },
  addButtonText: {
    color: colors.surface,
    ...typography.body,
    fontWeight: '600',
    marginLeft: spacing.s,
  },
  fab: {
    position: 'absolute',
    right: spacing.l,
    bottom: spacing.l,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
});

export default RabbitsListScreen;
