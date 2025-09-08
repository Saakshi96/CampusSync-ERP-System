import { Picker } from '@react-native-picker/picker';
import {
    BarChart3,
    BookOpen,
    Building2,
    Calendar,
    ChevronRight,
    ClipboardCheck,
    Edit,
    GraduationCap,
    Home,
    LogOut,
    Menu,
    Plus,
    Save,
    Search,
    Settings,
    User,
    Users,
    X,
    XCircle
} from 'lucide-react-native'; // Note: Using a native-compatible icon library
import { useState } from 'react';
import { Dimensions, FlatList, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');
const isTablet = width > 768;

const UniversityDashboard = () => {
  const [activeScreen, setActiveScreen] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [departments, setDepartments] = useState([
    {
      id: 1,
      name: 'Computer Engineering',
      code: 'COMP',
      facultyCount: 25,
      studentCount: 500,
      hod: 'Dr. John Smith',
      description: 'Department of Computer Engineering focuses on software and hardware development.',
      email: 'comp@university.edu',
      phone: '+1-234-567-8900',
      office: 'Block A, Floor 3'
    },
    {
      id: 2,
      name: 'Electrical Engineering',
      code: 'EE',
      facultyCount: 30,
      studentCount: 450,
      hod: 'Dr. Sarah Johnson',
      description: 'Department of Electrical Engineering specializes in power systems and electronics.',
      email: 'ee@university.edu',
      phone: '+1-234-567-8901',
      office: 'Block B, Floor 2'
    },
    {
      id: 3,
      name: 'Mechanical Engineering',
      code: 'MECH',
      facultyCount: 35,
      studentCount: 600,
      hod: 'Dr. Michael Brown',
      description: 'Department of Mechanical Engineering focuses on design and manufacturing.',
      email: 'mech@university.edu',
      phone: '+1-234-567-8902',
      office: 'Block C, Floor 1'
    }
  ]);

  const [faculty, setFaculty] = useState([
    {
      id: 1,
      name: 'Dr. John Smith',
      employeeCode: 'FAC001',
      designation: 'Professor',
      department: 'Computer Engineering',
      employmentType: 'Full-time',
      photo: null,
      qualifications: [
        { degree: 'Ph.D', discipline: 'Computer Science', institute: 'MIT', year: '2010' }
      ],
      specializations: ['Machine Learning', 'Data Science'],
      email: 'john.smith@university.edu',
      phone: '+1-234-567-9000',
      office: 'A-301'
    },
    {
      id: 2,
      name: 'Dr. Sarah Johnson',
      employeeCode: 'FAC002',
      designation: 'Associate Professor',
      department: 'Electrical Engineering',
      employmentType: 'Full-time',
      photo: null,
      qualifications: [
        { degree: 'Ph.D', discipline: 'Electrical Engineering', institute: 'Stanford', year: '2012' }
      ],
      specializations: ['Power Systems', 'Renewable Energy'],
      email: 'sarah.johnson@university.edu',
      phone: '+1-234-567-9001',
      office: 'B-205'
    }
  ]);

  const [schemes, setSchemes] = useState([
    {
      id: 1,
      name: 'CBCGS-HME 2023',
      code: 'HME2023',
      startYear: 2023,
      durationYears: 4,
      status: 'active'
    },
    {
      id: 2,
      name: 'CBCGS 2020',
      code: 'CBCGS2020',
      startYear: 2020,
      durationYears: 4,
      status: 'inactive'
    }
  ]);

  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [selectedFaculty, setSelectedFaculty] = useState(null);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  const handleItemClick = (screenId, item = null) => {
    setActiveScreen(screenId);
    setSelectedDepartment(null);
    setSelectedFaculty(null);
    setSelectedScheme(null);
    setIsEditing(false);

    if (screenId.includes('details')) {
      if (screenId === 'department-details') setSelectedDepartment(item);
      if (screenId === 'faculty-details') setSelectedFaculty(item);
      if (screenId === 'scheme-details') setSelectedScheme(item);
    }
    if (!isTablet) setIsSidebarOpen(false);
  };

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleSaveClick = () => {
    setIsEditing(false);
  };

  const handleCancelClick = () => {
    setIsEditing(false);
  };

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'departments', label: 'Departments', icon: Building2 },
    { id: 'students', label: 'Students', icon: Users },
    { id: 'faculty', label: 'Faculty', icon: GraduationCap },
    { id: 'schemes', label: 'Courses / Scheme', icon: BookOpen },
    { id: 'timetable', label: 'Timetable', icon: Calendar },
    { id: 'attendance', label: 'Attendance', icon: ClipboardCheck },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'logout', label: 'Logout', icon: LogOut }
  ];

  const Sidebar = () => (
    <View style={[styles.sidebar, !isTablet && styles.mobileSidebar, !isTablet && !isSidebarOpen && styles.sidebarClosed]}>
      <View style={styles.sidebarHeader}>
        <Text style={styles.sidebarTitle}>Dashboard</Text>
        {!isTablet && (
          <TouchableOpacity onPress={() => setIsSidebarOpen(false)}>
            <X size={24} color="#4b5563" />
          </TouchableOpacity>
        )}
      </View>
      <View style={styles.sidebarNav}>
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen.startsWith(item.id);
          return (
            <TouchableOpacity
              key={item.id}
              onPress={() => handleItemClick(item.id)}
              style={[styles.navItem, isActive && styles.navItemActive]}
            >
              <Icon size={20} color={isActive ? '#2563eb' : '#4b5563'} style={styles.navIcon} />
              <Text style={[styles.navText, isActive && styles.navTextActive]}>{item.label}</Text>
            </TouchableOpacity>
          );
        })}
      </View>
      <View style={styles.userProfile}>
        <View style={styles.profileIcon}>
          <Text style={styles.profileText}>A</Text>
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>admin</Text>
          <Text style={styles.profileEmail}>admin@gmail.com</Text>
        </View>
      </View>
    </View>
  );

  const Header = () => (
    <View style={styles.header}>
      {!isTablet && (
        <TouchableOpacity onPress={() => setIsSidebarOpen(true)}>
          <Menu size={24} color="#4b5563" />
        </TouchableOpacity>
      )}
      <Text style={styles.headerTitle}>{activeScreen.includes('-') ? activeScreen.split('-')[0] : activeScreen}</Text>
      <View style={styles.headerActions}>
        <Search size={20} color="#9ca3af" style={styles.searchIcon} />
        <View style={styles.notificationBubble}>
          <Text style={styles.notificationText}>3</Text>
        </View>
      </View>
    </View>
  );

  const DepartmentCard = ({ dept }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handleItemClick('department-details', dept)}
    >
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.cardTitle}>{dept.name}</Text>
          <Text style={styles.cardSubtitle}>Code: {dept.code}</Text>
        </View>
        <ChevronRight size={20} color="#3b82f6" />
      </View>
      <View style={styles.cardDetails}>
        <View style={styles.detailsBoxBlue}>
          <Text style={styles.detailsCount}>{dept.facultyCount}</Text>
          <Text style={styles.detailsLabel}>Faculty</Text>
        </View>
        <View style={styles.detailsBoxGreen}>
          <Text style={styles.detailsCount}>{dept.studentCount}</Text>
          <Text style={styles.detailsLabel}>Students</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const FacultyCard = ({ member }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handleItemClick('faculty-details', member)}
    >
      <View style={styles.cardHeader}>
        <View style={styles.avatar}>
          <User size={24} color="#9ca3af" />
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>{member.name}</Text>
          <Text style={styles.cardSubtitle}>{member.designation}</Text>
          <Text style={styles.cardDept}>{member.department}</Text>
        </View>
        <ChevronRight size={20} color="#3b82f6" />
      </View>
    </TouchableOpacity>
  );

  const SchemeCard = ({ scheme }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => handleItemClick('scheme-details', scheme)}
    >
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.cardTitle}>{scheme.name}</Text>
          <Text style={styles.cardSubtitle}>Code: {scheme.code}</Text>
          <Text style={styles.cardSubtitle}>Start Year: {scheme.startYear}</Text>
        </View>
        <ChevronRight size={20} color="#3b82f6" />
      </View>
      <View style={[styles.statusBadge, scheme.status === 'active' ? styles.statusActive : styles.statusInactive]}>
        <Text style={styles.statusText}>{scheme.status.toUpperCase()}</Text>
      </View>
    </TouchableOpacity>
  );

  const renderScreen = () => {
    switch (activeScreen) {
      case 'departments':
        return <DepartmentsList />;
      case 'department-details':
        return <DepartmentDetails />;
      case 'faculty':
        return <FacultyList />;
      case 'faculty-details':
        return <FacultyDetails />;
      case 'schemes':
        return <SchemesList />;
      case 'scheme-details':
        return <SchemeDetails />;
      default:
        return (
          <View style={styles.contentArea}>
            <Text style={styles.pageTitle}>Welcome to the Dashboard!</Text>
            <Text style={styles.welcomeText}>Select an option from the sidebar to manage departments, faculty, and college schemes.</Text>
          </View>
        );
    }
  };

  const DepartmentsList = () => (
    <View style={styles.contentArea}>
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>Departments</Text>
        <TouchableOpacity style={styles.addButton}>
          <Plus size={20} color="white" style={styles.iconMargin} />
          <Text style={styles.buttonText}>Add Department</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.searchContainer}>
        <Search size={20} color="#9ca3af" style={styles.searchInputIcon} />
        <TextInput
          placeholder="Search departments..."
          style={styles.searchInput}
        />
      </View>
      <FlatList
        data={departments}
        renderItem={({ item }) => <DepartmentCard dept={item} />}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.cardGrid}
      />
    </View>
  );

  const DepartmentDetails = () => (
    <ScrollView style={styles.contentArea}>
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>{selectedDepartment?.name}</Text>
        <View style={styles.actionButtons}>
          {!isEditing ? (
            <TouchableOpacity onPress={handleEditClick} style={styles.editButton}>
              <Edit size={20} color="white" style={styles.iconMargin} />
              <Text style={styles.buttonText}>Edit</Text>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity onPress={handleSaveClick} style={styles.saveButton}>
                <Save size={20} color="white" style={styles.iconMargin} />
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleCancelClick} style={styles.cancelButton}>
                <XCircle size={20} color="white" style={styles.iconMargin} />
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
      <View style={styles.formContainer}>
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>General Information</Text>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Department Name</Text>
            <TextInput style={styles.formInput} value={selectedDepartment?.name} editable={isEditing} />
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Department Code</Text>
            <TextInput style={styles.formInput} value={selectedDepartment?.code} editable={isEditing} />
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Head of Department</Text>
            <Picker
              selectedValue={selectedDepartment?.hod}
              style={[styles.formInput, { height: 50 }]}
              enabled={isEditing}
            >
              <Picker.Item label="Select HoD" value="" />
              {faculty.map(member => <Picker.Item key={member.id} label={member.name} value={member.name} />)}
            </Picker>
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Description</Text>
            <TextInput style={styles.formInput} value={selectedDepartment?.description} editable={isEditing} multiline numberOfLines={4} />
          </View>
        </View>
      </View>
    </ScrollView>
  );

  const FacultyList = () => (
    <View style={styles.contentArea}>
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>Faculty</Text>
        <TouchableOpacity style={styles.addButton}>
          <Plus size={20} color="white" style={styles.iconMargin} />
          <Text style={styles.buttonText}>Add Faculty</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.searchContainer}>
        <Search size={20} color="#9ca3af" style={styles.searchInputIcon} />
        <TextInput
          placeholder="Search by name or employee code..."
          style={styles.searchInput}
        />
      </View>
      <FlatList
        data={faculty}
        renderItem={({ item }) => <FacultyCard member={item} />}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.cardGrid}
      />
    </View>
  );

  const FacultyDetails = () => (
    <ScrollView style={styles.contentArea}>
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>{selectedFaculty?.name}</Text>
        <View style={styles.actionButtons}>
          {!isEditing ? (
            <TouchableOpacity onPress={handleEditClick} style={styles.editButton}>
              <Edit size={20} color="white" style={styles.iconMargin} />
              <Text style={styles.buttonText}>Edit</Text>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity onPress={handleSaveClick} style={styles.saveButton}>
                <Save size={20} color="white" style={styles.iconMargin} />
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleCancelClick} style={styles.cancelButton}>
                <XCircle size={20} color="white" style={styles.iconMargin} />
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
      <View style={styles.formContainer}>
        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Profile Information</Text>
          <View style={styles.avatarContainer}>
            <View style={styles.largeAvatar}>
              <User size={32} color="#9ca3af" />
            </View>
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Name</Text>
            <TextInput style={styles.formInput} value={selectedFaculty?.name} editable={isEditing} />
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Employee Code</Text>
            <TextInput style={styles.formInput} value={selectedFaculty?.employeeCode} editable={isEditing} />
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Designation</Text>
            <Picker
              selectedValue={selectedFaculty?.designation}
              style={[styles.formInput, { height: 50 }]}
              enabled={isEditing}
            >
              <Picker.Item label="Select Designation" value="" />
              <Picker.Item label="Professor" value="Professor" />
              <Picker.Item label="Associate Professor" value="Associate Professor" />
              <Picker.Item label="Assistant Professor" value="Assistant Professor" />
            </Picker>
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Department</Text>
            <Picker
              selectedValue={selectedFaculty?.department}
              style={[styles.formInput, { height: 50 }]}
              enabled={isEditing}
            >
              <Picker.Item label="Select Department" value="" />
              {departments.map(dept => <Picker.Item key={dept.id} label={dept.name} value={dept.name} />)}
            </Picker>
          </View>
        </View>
      </View>
    </ScrollView>
  );

  const SchemesList = () => (
    <View style={styles.contentArea}>
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>College Schemes</Text>
        <TouchableOpacity style={styles.addButton}>
          <Plus size={20} color="white" style={styles.iconMargin} />
          <Text style={styles.buttonText}>Add Scheme</Text>
        </TouchableOpacity>
      </View>
      <FlatList
        data={schemes}
        renderItem={({ item }) => <SchemeCard scheme={item} />}
        keyExtractor={item => item.id.toString()}
        contentContainerStyle={styles.cardGrid}
      />
    </View>
  );

  const SchemeDetails = () => (
    <ScrollView style={styles.contentArea}>
      <View style={styles.pageHeader}>
        <Text style={styles.pageTitle}>{selectedScheme?.name}</Text>
        <View style={styles.actionButtons}>
          {!isEditing ? (
            <TouchableOpacity onPress={handleEditClick} style={styles.editButton}>
              <Edit size={20} color="white" style={styles.iconMargin} />
              <Text style={styles.buttonText}>Edit</Text>
            </TouchableOpacity>
          ) : (
            <>
              <TouchableOpacity onPress={handleSaveClick} style={styles.saveButton}>
                <Save size={20} color="white" style={styles.iconMargin} />
                <Text style={styles.buttonText}>Save</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={handleCancelClick} style={styles.cancelButton}>
                <XCircle size={20} color="white" style={styles.iconMargin} />
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
      <View style={styles.formContainer}>
        <View style={styles.formSection}>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Scheme Name</Text>
            <TextInput style={styles.formInput} value={selectedScheme?.name} editable={isEditing} />
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Scheme Code</Text>
            <TextInput style={styles.formInput} value={selectedScheme?.code} editable={isEditing} />
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Start Year</Text>
            <TextInput style={styles.formInput} value={selectedScheme?.startYear.toString()} editable={isEditing} keyboardType="numeric" />
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Duration (Years)</Text>
            <TextInput style={styles.formInput} value={selectedScheme?.durationYears.toString()} editable={isEditing} keyboardType="numeric" />
          </View>
          <View style={styles.formGroup}>
            <Text style={styles.formLabel}>Status</Text>
            <Picker
              selectedValue={selectedScheme?.status}
              style={[styles.formInput, { height: 50 }]}
              enabled={isEditing}
            >
              <Picker.Item label="Active" value="active" />
              <Picker.Item label="Inactive" value="inactive" />
            </Picker>
          </View>
        </View>
      </View>
    </ScrollView>
  );

  return (
    <View style={styles.container}>
      {isTablet && <Sidebar />}
      {!isTablet && isSidebarOpen && (
        <View style={StyleSheet.absoluteFill}>
          <Sidebar />
          <TouchableOpacity style={styles.backdrop} onPress={() => setIsSidebarOpen(false)} />
        </View>
      )}
      <View style={styles.mainContent}>
        <Header />
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {renderScreen()}
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    backgroundColor: '#f3f4f6',
  },
  sidebar: {
    width: 250,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
  },
  mobileSidebar: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    zIndex: 10,
    width: 300,
  },
  sidebarClosed: {
    transform: [{ translateX: -300 }],
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  sidebarHeader: {
    padding: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sidebarTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  sidebarNav: {
    flex: 1,
    paddingVertical: 16,
  },
  navItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  navItemActive: {
    backgroundColor: '#dbeafe',
    borderRightWidth: 2,
    borderRightColor: '#3b82f6',
  },
  navIcon: {
    marginRight: 12,
  },
  navText: {
    color: '#4b5563',
  },
  navTextActive: {
    color: '#2563eb',
  },
  userProfile: {
    padding: 24,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#3b82f6',
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileText: {
    color: 'white',
    fontWeight: 'bold',
  },
  profileInfo: {
    marginLeft: 12,
  },
  profileName: {
    fontWeight: 'bold',
    color: '#1f2937',
  },
  profileEmail: {
    fontSize: 12,
    color: '#4b5563',
  },
  mainContent: {
    flex: 1,
  },
  header: {
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerTitle: {
    color: '#4b5563',
    textTransform: 'capitalize',
    fontSize: 16,
    fontWeight: '500',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIcon: {
    marginRight: 12,
  },
  notificationBubble: {
    width: 32,
    height: 32,
    backgroundColor: 'red',
    borderRadius: 9999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationText: {
    color: 'white',
    fontSize: 12,
  },
  contentArea: {
    flex: 1,
    padding: 24,
  },
  pageHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  pageTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  addButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  searchContainer: {
    marginBottom: 24,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },
  searchInput: {
    flex: 1,
    paddingLeft: 40,
    paddingRight: 16,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    backgroundColor: 'white',
  },
  searchInputIcon: {
    position: 'absolute',
    left: 12,
    zIndex: 1,
  },
  cardGrid: {
    paddingBottom: 20,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#4b5563',
  },
  cardDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  detailsBoxBlue: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#eff6ff',
    borderRadius: 8,
    marginRight: 8,
  },
  detailsBoxGreen: {
    flex: 1,
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#d1fae5',
    borderRadius: 8,
    marginLeft: 8,
  },
  detailsCount: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  detailsLabel: {
    fontSize: 12,
    color: '#4b5563',
  },
  formContainer: {
    // Add padding if needed
  },
  formSection: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  formGroup: {
    marginBottom: 16,
  },
  formLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#4b5563',
    marginBottom: 4,
  },
  formInput: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#f9fafb',
    color: '#1f2937',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  editButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#10b981',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 8,
  },
  cancelButton: {
    backgroundColor: '#6b7280',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  welcomeText: {
    marginTop: 16,
    color: '#4b5563',
  },
});

export default UniversityDashboard;