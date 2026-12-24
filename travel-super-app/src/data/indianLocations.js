// Comprehensive dataset of Indian states, UTs, commercial airport cities, and popular destinations.
// Entries with `airportCode` & `airportName` are shown on the Flights tab as well as other tabs.

export const INDIAN_LOCATIONS = [
  // Andhra Pradesh
  { city: 'Visakhapatnam', state: 'Andhra Pradesh', airportName: 'Visakhapatnam International Airport', airportCode: 'VTZ', type: 'city' },
  { city: 'Vijayawada', state: 'Andhra Pradesh', airportName: 'Vijayawada International Airport', airportCode: 'VGA', type: 'city' },
  { city: 'Tirupati', state: 'Andhra Pradesh', airportName: 'Tirupati Airport', airportCode: 'TIR', type: 'city' },
  { city: 'Rajahmundry', state: 'Andhra Pradesh', airportName: 'Rajahmundry Airport', airportCode: 'RJA', type: 'city' },
  { city: 'Kadapa', state: 'Andhra Pradesh', airportName: 'Kadapa Airport', airportCode: 'CDP', type: 'city' },
  { city: 'Kurnool', state: 'Andhra Pradesh', airportName: 'Uyyalawada Narasimha Reddy Airport', airportCode: 'KJB', type: 'city' },
  { city: 'Srisailam', state: 'Andhra Pradesh', type: 'city' },

  // Arunachal Pradesh
  { city: 'Itanagar', state: 'Arunachal Pradesh', airportName: 'Donyi Polo Airport', airportCode: 'HGI', type: 'city' },
  { city: 'Pasighat', state: 'Arunachal Pradesh', airportName: 'Pasighat Airport', airportCode: 'IXT', type: 'city' },
  { city: 'Tezu', state: 'Arunachal Pradesh', airportName: 'Tezu Airport', airportCode: 'TEI', type: 'city' },
  { city: 'Tawang', state: 'Arunachal Pradesh', type: 'city' },

  // Assam
  { city: 'Guwahati', state: 'Assam', airportName: 'Lokpriya Gopinath Bordoloi International Airport', airportCode: 'GAU', type: 'city' },
  { city: 'Dibrugarh', state: 'Assam', airportName: 'Dibrugarh Airport', airportCode: 'DIB', type: 'city' },
  { city: 'Silchar', state: 'Assam', airportName: 'Silchar Airport', airportCode: 'IXS', type: 'city' },
  { city: 'Jorhat', state: 'Assam', airportName: 'Jorhat Airport', airportCode: 'JRH', type: 'city' },
  { city: 'Tezpur', state: 'Assam', airportName: 'Tezpur Airport', airportCode: 'TEZ', type: 'city' },
  { city: 'North Lakhimpur', state: 'Assam', airportName: 'Lilabari Airport', airportCode: 'IXI', type: 'city' },
  { city: 'Kaziranga', state: 'Assam', type: 'city' },

  // Bihar
  { city: 'Patna', state: 'Bihar', airportName: 'Jay Prakash Narayan Airport', airportCode: 'PAT', type: 'city' },
  { city: 'Gaya', state: 'Bihar', airportName: 'Gaya Airport', airportCode: 'GAY', type: 'city' },
  { city: 'Darbhanga', state: 'Bihar', airportName: 'Darbhanga Airport', airportCode: 'DBR', type: 'city' },

  // Chhattisgarh
  { city: 'Raipur', state: 'Chhattisgarh', airportName: 'Swami Vivekananda Airport', airportCode: 'RPR', type: 'city' },
  { city: 'Bilaspur', state: 'Chhattisgarh', airportName: 'Bilasa Devi Kevat Airport', airportCode: 'PAB', type: 'city' },
  { city: 'Jagdalpur', state: 'Chhattisgarh', airportName: 'Jagdalpur Airport', airportCode: 'JGB', type: 'city' },

  // Goa
  { city: 'South Goa', state: 'Goa', airportName: 'Dabolim Airport (Goa International)', airportCode: 'GOI', type: 'city' },
  { city: 'North Goa', state: 'Goa', airportName: 'Manohar International Airport (Mopa)', airportCode: 'GOX', type: 'city' },
  { city: 'Panaji', state: 'Goa', airportName: 'Dabolim Airport', airportCode: 'GOI', type: 'city' },
  { city: 'Goa', state: 'Goa', airportName: 'Dabolim / Mopa Airport', airportCode: 'GOI', type: 'state' },

  // Gujarat
  { city: 'Ahmedabad', state: 'Gujarat', airportName: 'Sardar Vallabhbhai Patel International Airport', airportCode: 'AMD', type: 'city' },
  { city: 'Surat', state: 'Gujarat', airportName: 'Surat International Airport', airportCode: 'STV', type: 'city' },
  { city: 'Vadodara', state: 'Gujarat', airportName: 'Vadodara Airport', airportCode: 'BDQ', type: 'city' },
  { city: 'Rajkot', state: 'Gujarat', airportName: 'Rajkot International Airport (Hirasar)', airportCode: 'HSR', type: 'city' },
  { city: 'Bhavnagar', state: 'Gujarat', airportName: 'Bhavnagar Airport', airportCode: 'BHU', type: 'city' },
  { city: 'Jamnagar', state: 'Gujarat', airportName: 'Jamnagar Airport', airportCode: 'JGA', type: 'city' },
  { city: 'Bhuj', state: 'Gujarat', airportName: 'Bhuj Airport', airportCode: 'BHJ', type: 'city' },
  { city: 'Kandla', state: 'Gujarat', airportName: 'Kandla Airport', airportCode: 'IXY', type: 'city' },
  { city: 'Porbandar', state: 'Gujarat', airportName: 'Porbandar Airport', airportCode: 'PBD', type: 'city' },
  { city: 'Keshod', state: 'Gujarat', airportName: 'Keshod Airport', airportCode: 'IXK', type: 'city' },

  // Haryana
  { city: 'Gurugram', state: 'Haryana', airportName: 'Indira Gandhi International Airport (nearby)', airportCode: 'DEL', type: 'city' },
  { city: 'Hisar', state: 'Haryana', airportName: 'Hisar Airport', airportCode: 'HSS', type: 'city' },
  { city: 'Faridabad', state: 'Haryana', type: 'city' },

  // Himachal Pradesh
  { city: 'Shimla', state: 'Himachal Pradesh', airportName: 'Shimla Airport', airportCode: 'SLV', type: 'city' },
  { city: 'Dharamshala', state: 'Himachal Pradesh', airportName: 'Kangra Airport (Gaggal)', airportCode: 'DHM', type: 'city' },
  { city: 'Kullu', state: 'Himachal Pradesh', airportName: 'Bhuntar Airport (Kullu-Manali)', airportCode: 'KUU', type: 'city' },
  { city: 'Manali', state: 'Himachal Pradesh', airportName: 'Bhuntar Airport (Kullu-Manali)', airportCode: 'KUU', type: 'city' },

  // Jharkhand
  { city: 'Ranchi', state: 'Jharkhand', airportName: 'Birsa Munda Airport', airportCode: 'IXR', type: 'city' },
  { city: 'Deoghar', state: 'Jharkhand', airportName: 'Deoghar Airport', airportCode: 'DGH', type: 'city' },
  { city: 'Jamshedpur', state: 'Jharkhand', airportName: 'Sonari Airport', airportCode: 'IXW', type: 'city' },
  { city: 'Dhanbad', state: 'Jharkhand', type: 'city' },
  { city: 'Bokaro', state: 'Jharkhand', type: 'city' },

  // Karnataka
  { city: 'Bengaluru', state: 'Karnataka', airportName: 'Kempegowda International Airport', airportCode: 'BLR', type: 'city' },
  { city: 'Mangaluru', state: 'Karnataka', airportName: 'Mangaluru International Airport', airportCode: 'IXE', type: 'city' },
  { city: 'Mysuru', state: 'Karnataka', airportName: 'Mysuru Airport', airportCode: 'MYQ', type: 'city' },
  { city: 'Hubballi', state: 'Karnataka', airportName: 'Hubballi Airport', airportCode: 'HBX', type: 'city' },
  { city: 'Belagavi', state: 'Karnataka', airportName: 'Belagavi Airport', airportCode: 'IXG', type: 'city' },
  { city: 'Kalaburagi', state: 'Karnataka', airportName: 'Kalaburagi Airport', airportCode: 'GBI', type: 'city' },
  { city: 'Shivamogga', state: 'Karnataka', airportName: 'Kuvempu Airport', airportCode: 'RQY', type: 'city' },
  { city: 'Bidar', state: 'Karnataka', airportName: 'Bidar Airport', airportCode: 'IXX', type: 'city' },
  { city: 'Vidyanagar (Hampi)', state: 'Karnataka', airportName: 'Jindal Vijaynagar Airport', airportCode: 'VDY', type: 'city' },
  { city: 'Coorg', state: 'Karnataka', type: 'city' },
  { city: 'Udupi', state: 'Karnataka', type: 'city' },

  // Kerala
  { city: 'Kochi', state: 'Kerala', airportName: 'Cochin International Airport', airportCode: 'COK', type: 'city' },
  { city: 'Thiruvananthapuram', state: 'Kerala', airportName: 'Trivandrum International Airport', airportCode: 'TRV', type: 'city' },
  { city: 'Kozhikode', state: 'Kerala', airportName: 'Calicut International Airport', airportCode: 'CCJ', type: 'city' },
  { city: 'Kannur', state: 'Kerala', airportName: 'Kannur International Airport', airportCode: 'CNN', type: 'city' },
  { city: 'Munnar', state: 'Kerala', type: 'city' },
  { city: 'Alleppey', state: 'Kerala', type: 'city' },
  { city: 'Wayanad', state: 'Kerala', type: 'city' },

  // Madhya Pradesh
  { city: 'Indore', state: 'Madhya Pradesh', airportName: 'Devi Ahilya Bai Holkar Airport', airportCode: 'IDR', type: 'city' },
  { city: 'Bhopal', state: 'Madhya Pradesh', airportName: 'Raja Bhoj Airport', airportCode: 'BHO', type: 'city' },
  { city: 'Jabalpur', state: 'Madhya Pradesh', airportName: 'Jabalpur Airport', airportCode: 'JLR', type: 'city' },
  { city: 'Gwalior', state: 'Madhya Pradesh', airportName: 'Rajmata Vijaya Raje Scindia Airport', airportCode: 'GWL', type: 'city' },
  { city: 'Khajuraho', state: 'Madhya Pradesh', airportName: 'Khajuraho Airport', airportCode: 'HJR', type: 'city' },
  { city: 'Rewa', state: 'Madhya Pradesh', airportName: 'Rewa Airport', airportCode: 'REW', type: 'city' },
  { city: 'Maheshwar', state: 'Madhya Pradesh', type: 'city' },

  // Maharashtra
  { city: 'Mumbai', state: 'Maharashtra', airportName: 'Chhatrapati Shivaji Maharaj International Airport', airportCode: 'BOM', type: 'city' },
  { city: 'Pune', state: 'Maharashtra', airportName: 'Pune Airport', airportCode: 'PNQ', type: 'city' },
  { city: 'Nagpur', state: 'Maharashtra', airportName: 'Dr. Babasaheb Ambedkar International Airport', airportCode: 'NAG', type: 'city' },
  { city: 'Nashik', state: 'Maharashtra', airportName: 'Nashik Airport (Ozar)', airportCode: 'ISK', type: 'city' },
  { city: 'Chhatrapati Sambhajinagar (Aurangabad)', state: 'Maharashtra', airportName: 'Aurangabad Airport', airportCode: 'IXU', type: 'city' },
  { city: 'Kolhapur', state: 'Maharashtra', airportName: 'Kolhapur Airport', airportCode: 'KLH', type: 'city' },
  { city: 'Shirdi', state: 'Maharashtra', airportName: 'Shirdi Airport', airportCode: 'SAG', type: 'city' },
  { city: 'Nanded', state: 'Maharashtra', airportName: 'Shri Guru Gobind Singh Ji Airport', airportCode: 'NDC', type: 'city' },
  { city: 'Jalgaon', state: 'Maharashtra', airportName: 'Jalgaon Airport', airportCode: 'JLG', type: 'city' },
  { city: 'Gondia', state: 'Maharashtra', airportName: 'Gondia Airport', airportCode: 'GDB', type: 'city' },
  { city: 'Lonavala', state: 'Maharashtra', type: 'city' },
  { city: 'Mahabaleshwar', state: 'Maharashtra', type: 'city' },

  // Manipur
  { city: 'Imphal', state: 'Manipur', airportName: 'Bir Tikendrajit International Airport', airportCode: 'IMF', type: 'city' },

  // Meghalaya
  { city: 'Shillong', state: 'Meghalaya', airportName: 'Shillong Airport (Umroi)', airportCode: 'SHL', type: 'city' },

  // Mizoram
  { city: 'Aizawl', state: 'Mizoram', airportName: 'Lengpui Airport', airportCode: 'AJL', type: 'city' },

  // Nagaland
  { city: 'Dimapur', state: 'Nagaland', airportName: 'Dimapur Airport', airportCode: 'DMU', type: 'city' },
  { city: 'Kohima', state: 'Nagaland', type: 'city' },

  // Odisha
  { city: 'Bhubaneswar', state: 'Odisha', airportName: 'Biju Patnaik International Airport', airportCode: 'BBI', type: 'city' },
  { city: 'Jharsuguda', state: 'Odisha', airportName: 'Veer Surendra Sai Airport', airportCode: 'JRG', type: 'city' },
  { city: 'Rourkela', state: 'Odisha', airportName: 'Rourkela Airport', airportCode: 'RRK', type: 'city' },
  { city: 'Puri', state: 'Odisha', type: 'city' },

  // Punjab
  { city: 'Amritsar', state: 'Punjab', airportName: 'Sri Guru Ram Dass Jee International Airport', airportCode: 'ATQ', type: 'city' },
  { city: 'Ludhiana', state: 'Punjab', airportName: 'Sahnewal Airport', airportCode: 'LUH', type: 'city' },
  { city: 'Bathinda', state: 'Punjab', airportName: 'Bathinda Airport', airportCode: 'BUP', type: 'city' },
  { city: 'Pathankot', state: 'Punjab', airportName: 'Pathankot Airport', airportCode: 'IXP', type: 'city' },
  { city: 'Jalandhar (Adampur)', state: 'Punjab', airportName: 'Adampur Airport', airportCode: 'AIP', type: 'city' },

  // Rajasthan
  { city: 'Jaipur', state: 'Rajasthan', airportName: 'Jaipur International Airport', airportCode: 'JAI', type: 'city' },
  { city: 'Udaipur', state: 'Rajasthan', airportName: 'Maharana Pratap Airport', airportCode: 'UDR', type: 'city' },
  { city: 'Jodhpur', state: 'Rajasthan', airportName: 'Jodhpur Airport', airportCode: 'JDH', type: 'city' },
  { city: 'Jaisalmer', state: 'Rajasthan', airportName: 'Jaisalmer Airport', airportCode: 'JSA', type: 'city' },
  { city: 'Bikaner', state: 'Rajasthan', airportName: 'Bikaner Airport (Nal)', airportCode: 'BKB', type: 'city' },
  { city: 'Kishangarh (Ajmer)', state: 'Rajasthan', airportName: 'Kishangarh Airport', airportCode: 'KQH', type: 'city' },
  { city: 'Alwar', state: 'Rajasthan', type: 'city' },

  // Sikkim
  { city: 'Pakyong (Gangtok)', state: 'Sikkim', airportName: 'Pakyong Airport', airportCode: 'PYG', type: 'city' },
  { city: 'Gangtok', state: 'Sikkim', type: 'city' },

  // Tamil Nadu
  { city: 'Chennai', state: 'Tamil Nadu', airportName: 'Chennai International Airport', airportCode: 'MAA', type: 'city' },
  { city: 'Coimbatore', state: 'Tamil Nadu', airportName: 'Coimbatore International Airport', airportCode: 'CJB', type: 'city' },
  { city: 'Madurai', state: 'Tamil Nadu', airportName: 'Madurai Airport', airportCode: 'IXM', type: 'city' },
  { city: 'Tiruchirappalli', state: 'Tamil Nadu', airportName: 'Tiruchirappalli International Airport', airportCode: 'TRZ', type: 'city' },
  { city: 'Thoothukudi (Tuticorin)', state: 'Tamil Nadu', airportName: 'Tuticorin Airport', airportCode: 'TCR', type: 'city' },
  { city: 'Salem', state: 'Tamil Nadu', airportName: 'Salem Airport', airportCode: 'SXV', type: 'city' },
  { city: 'Ooty', state: 'Tamil Nadu', type: 'city' },
  { city: 'Kodaikanal', state: 'Tamil Nadu', type: 'city' },

  // Telangana
  { city: 'Hyderabad', state: 'Telangana', airportName: 'Rajiv Gandhi International Airport', airportCode: 'HYD', type: 'city' },
  { city: 'Warangal', state: 'Telangana', type: 'city' },

  // Tripura
  { city: 'Agartala', state: 'Tripura', airportName: 'Maharaja Bir Bikram Airport', airportCode: 'IXA', type: 'city' },

  // Uttar Pradesh
  { city: 'Lucknow', state: 'Uttar Pradesh', airportName: 'Chaudhary Charan Singh International Airport', airportCode: 'LKO', type: 'city' },
  { city: 'Varanasi', state: 'Uttar Pradesh', airportName: 'Lal Bahadur Shastri International Airport', airportCode: 'VNS', type: 'city' },
  { city: 'Ayodhya', state: 'Uttar Pradesh', airportName: 'Maharishi Valmiki International Airport', airportCode: 'AYJ', type: 'city' },
  { city: 'Kanpur', state: 'Uttar Pradesh', airportName: 'Kanpur Airport', airportCode: 'KNU', type: 'city' },
  { city: 'Prayagraj', state: 'Uttar Pradesh', airportName: 'Prayagraj Airport', airportCode: 'IXD', type: 'city' },
  { city: 'Gorakhpur', state: 'Uttar Pradesh', airportName: 'Gorakhpur Airport', airportCode: 'GOP', type: 'city' },
  { city: 'Agra', state: 'Uttar Pradesh', airportName: 'Agra Airport', airportCode: 'AGR', type: 'city' },
  { city: 'Bareilly', state: 'Uttar Pradesh', airportName: 'Bareilly Airport', airportCode: 'BEK', type: 'city' },
  { city: 'Ghaziabad (Hindon)', state: 'Uttar Pradesh', airportName: 'Hindon Airport', airportCode: 'HDO', type: 'city' },
  { city: 'Kushinagar', state: 'Uttar Pradesh', airportName: 'Kushinagar International Airport', airportCode: 'KBK', type: 'city' },
  { city: 'Vrindavan', state: 'Uttar Pradesh', type: 'city' },

  // Uttarakhand
  { city: 'Dehradun', state: 'Uttarakhand', airportName: 'Jolly Grant Airport', airportCode: 'DED', type: 'city' },
  { city: 'Pantnagar', state: 'Uttarakhand', airportName: 'Pantnagar Airport', airportCode: 'PGH', type: 'city' },
  { city: 'Nainital', state: 'Uttarakhand', type: 'city' },
  { city: 'Bhimtal', state: 'Uttarakhand', type: 'city' },
  { city: 'Rishikesh', state: 'Uttarakhand', type: 'city' },
  { city: 'Kedarnath', state: 'Uttarakhand', type: 'city' },

  // West Bengal
  { city: 'Kolkata', state: 'West Bengal', airportName: 'Netaji Subhas Chandra Bose International Airport', airportCode: 'CCU', type: 'city' },
  { city: 'Bagdogra (Siliguri)', state: 'West Bengal', airportName: 'Bagdogra International Airport', airportCode: 'IXB', type: 'city' },
  { city: 'Durgapur', state: 'West Bengal', airportName: 'Kazi Nazrul Islam Airport', airportCode: 'RDP', type: 'city' },
  { city: 'Cooch Behar', state: 'West Bengal', airportName: 'Cooch Behar Airport', airportCode: 'COH', type: 'city' },
  { city: 'Darjeeling', state: 'West Bengal', type: 'city' },
  { city: 'Kalimpong', state: 'West Bengal', type: 'city' },

  // Union Territories
  { city: 'New Delhi', state: 'Delhi', airportName: 'Indira Gandhi International Airport', airportCode: 'DEL', type: 'city' },
  { city: 'Delhi', state: 'Delhi', airportName: 'Indira Gandhi International Airport', airportCode: 'DEL', type: 'city' },
  { city: 'Chandigarh', state: 'Chandigarh', airportName: 'Shaheed Bhagat Singh International Airport', airportCode: 'IXC', type: 'city' },
  { city: 'Srinagar', state: 'Jammu and Kashmir', airportName: 'Sheikh ul-Alam International Airport', airportCode: 'SXR', type: 'city' },
  { city: 'Jammu', state: 'Jammu and Kashmir', airportName: 'Jammu Airport', airportCode: 'IXJ', type: 'city' },
  { city: 'Leh', state: 'Ladakh', airportName: 'Kushok Bakula Rimpochee Airport', airportCode: 'IXL', type: 'city' },
  { city: 'Port Blair', state: 'Andaman and Nicobar Islands', airportName: 'Veer Savarkar International Airport', airportCode: 'IXZ', type: 'city' },
  { city: 'Agatti Island', state: 'Lakshadweep', airportName: 'Agatti Airport', airportCode: 'AGX', type: 'city' },
  { city: 'Puducherry', state: 'Puducherry', airportName: 'Puducherry Airport', airportCode: 'PNY', type: 'city' },
  { city: 'Diu', state: 'Dadra and Nagar Haveli and Daman and Diu', airportName: 'Diu Airport', airportCode: 'DIU', type: 'city' },
];

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chhattisgarh',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
  'Andaman and Nicobar Islands',
  'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Jammu and Kashmir',
  'Ladakh',
  'Lakshadweep',
  'Puducherry',
];

export const INDIAN_RAILWAY_STATIONS = [
  // Andhra Pradesh
  { city: 'Visakhapatnam', state: 'Andhra Pradesh', stationName: 'Visakhapatnam Junction', stationCode: 'VSKP' },
  { city: 'Vijayawada', state: 'Andhra Pradesh', stationName: 'Vijayawada Junction', stationCode: 'BZA' },
  { city: 'Tirupati', state: 'Andhra Pradesh', stationName: 'Tirupati Main', stationCode: 'TPTY' },
  { city: 'Rajahmundry', state: 'Andhra Pradesh', stationName: 'Rajahmundry Station', stationCode: 'RJY' },
  { city: 'Guntur', state: 'Andhra Pradesh', stationName: 'Guntur Junction', stationCode: 'GNT' },
  { city: 'Nellore', state: 'Andhra Pradesh', stationName: 'Nellore Station', stationCode: 'NLR' },

  // Assam & Northeast
  { city: 'Guwahati', state: 'Assam', stationName: 'Guwahati Railway Station', stationCode: 'GHY' },
  { city: 'Guwahati', state: 'Assam', stationName: 'Kamakhya Junction', stationCode: 'KYQ' },
  { city: 'Dibrugarh', state: 'Assam', stationName: 'Dibrugarh Station', stationCode: 'DBRG' },
  { city: 'Silchar', state: 'Assam', stationName: 'Silchar Station', stationCode: 'SCL' },
  { city: 'Jorhat', state: 'Assam', stationName: 'Jorhat Town', stationCode: 'JTTN' },
  { city: 'Dimapur', state: 'Nagaland', stationName: 'Dimapur Station', stationCode: 'DMV' },
  { city: 'Agartala', state: 'Tripura', stationName: 'Agartala Railway Station', stationCode: 'AGTL' },
  { city: 'Naharlagun (Itanagar)', state: 'Arunachal Pradesh', stationName: 'Naharlagun Station', stationCode: 'NHLN' },

  // Bihar
  { city: 'Patna', state: 'Bihar', stationName: 'Patna Junction', stationCode: 'PNBE' },
  { city: 'Patna', state: 'Bihar', stationName: 'Danapur Station', stationCode: 'DNR' },
  { city: 'Gaya', state: 'Bihar', stationName: 'Gaya Junction', stationCode: 'GAYA' },
  { city: 'Muzaffarpur', state: 'Bihar', stationName: 'Muzaffarpur Junction', stationCode: 'MFP' },
  { city: 'Darbhanga', state: 'Bihar', stationName: 'Darbhanga Junction', stationCode: 'DBG' },
  { city: 'Bhagalpur', state: 'Bihar', stationName: 'Bhagalpur Junction', stationCode: 'BGP' },

  // Chandigarh & Punjab
  { city: 'Chandigarh', state: 'Chandigarh', stationName: 'Chandigarh Junction', stationCode: 'CDG' },
  { city: 'Amritsar', state: 'Punjab', stationName: 'Amritsar Junction', stationCode: 'ASR' },
  { city: 'Ludhiana', state: 'Punjab', stationName: 'Ludhiana Junction', stationCode: 'LDH' },
  { city: 'Jalandhar', state: 'Punjab', stationName: 'Jalandhar City Junction', stationCode: 'JUC' },
  { city: 'Pathankot', state: 'Punjab', stationName: 'Pathankot Cantt', stationCode: 'PTKC' },

  // Chhattisgarh
  { city: 'Raipur', state: 'Chhattisgarh', stationName: 'Raipur Junction', stationCode: 'R' },
  { city: 'Bilaspur', state: 'Chhattisgarh', stationName: 'Bilaspur Junction', stationCode: 'BSP' },
  { city: 'Durg', state: 'Chhattisgarh', stationName: 'Durg Junction', stationCode: 'DURG' },

  // Delhi NCR
  { city: 'New Delhi', state: 'Delhi', stationName: 'New Delhi Railway Station', stationCode: 'NDLS' },
  { city: 'Delhi', state: 'Delhi', stationName: 'Old Delhi Junction', stationCode: 'DLI' },
  { city: 'New Delhi', state: 'Delhi', stationName: 'Hazrat Nizamuddin', stationCode: 'NZM' },
  { city: 'New Delhi', state: 'Delhi', stationName: 'Anand Vihar Terminal', stationCode: 'ANVT' },
  { city: 'Gurugram', state: 'Haryana', stationName: 'Gurgaon Railway Station', stationCode: 'GGN' },
  { city: 'Faridabad', state: 'Haryana', stationName: 'Faridabad Station', stationCode: 'FDB' },
  { city: 'Ambala', state: 'Haryana', stationName: 'Ambala Cantt Junction', stationCode: 'UMB' },

  // Goa
  { city: 'South Goa', state: 'Goa', stationName: 'Madgaon Junction (Margao)', stationCode: 'MAO' },
  { city: 'North Goa', state: 'Goa', stationName: 'Thivim Station', stationCode: 'THVM' },
  { city: 'North Goa', state: 'Goa', stationName: 'Karmali Station (Panaji)', stationCode: 'KRMI' },
  { city: 'South Goa', state: 'Goa', stationName: 'Vasco Da Gama', stationCode: 'VSG' },

  // Gujarat
  { city: 'Ahmedabad', state: 'Gujarat', stationName: 'Ahmedabad Junction (Kalupur)', stationCode: 'ADI' },
  { city: 'Surat', state: 'Gujarat', stationName: 'Surat Railway Station', stationCode: 'ST' },
  { city: 'Vadodara', state: 'Gujarat', stationName: 'Vadodara Junction', stationCode: 'BRC' },
  { city: 'Rajkot', state: 'Gujarat', stationName: 'Rajkot Junction', stationCode: 'RJT' },
  { city: 'Bhavnagar', state: 'Gujarat', stationName: 'Bhavnagar Terminus', stationCode: 'BVC' },
  { city: 'Bhuj', state: 'Gujarat', stationName: 'Bhuj Station', stationCode: 'BHUJ' },

  // Himachal Pradesh & J&K
  { city: 'Shimla', state: 'Himachal Pradesh', stationName: 'Shimla Station', stationCode: 'SML' },
  { city: 'Kalka', state: 'Haryana', stationName: 'Kalka Station', stationCode: 'KLK' },
  { city: 'Jammu', state: 'Jammu and Kashmir', stationName: 'Jammu Tawi', stationCode: 'JAT' },
  { city: 'Katra', state: 'Jammu and Kashmir', stationName: 'Shri Mata Vaishno Devi Katra', stationCode: 'SVDK' },

  // Jharkhand
  { city: 'Ranchi', state: 'Jharkhand', stationName: 'Ranchi Junction', stationCode: 'RNC' },
  { city: 'Ranchi', state: 'Jharkhand', stationName: 'Hatia Station', stationCode: 'HTE' },
  { city: 'Jamshedpur', state: 'Jharkhand', stationName: 'Tatanagar Junction', stationCode: 'TATA' },
  { city: 'Dhanbad', state: 'Jharkhand', stationName: 'Dhanbad Junction', stationCode: 'DHN' },
  { city: 'Bokaro', state: 'Jharkhand', stationName: 'Bokaro Steel City', stationCode: 'BKSC' },
  { city: 'Deoghar', state: 'Jharkhand', stationName: 'Jasidih Junction', stationCode: 'JSME' },
  { city: 'Koderma', state: 'Jharkhand', stationName: 'Koderma Junction', stationCode: 'KQR' },
  { city: 'Hazaribagh', state: 'Jharkhand', stationName: 'Hazaribagh Town', stationCode: 'HZBN' },

  // Karnataka
  { city: 'Bengaluru', state: 'Karnataka', stationName: 'KSR Bengaluru City Junction', stationCode: 'SBC' },
  { city: 'Bengaluru', state: 'Karnataka', stationName: 'Yesvantpur Junction', stationCode: 'YPR' },
  { city: 'Bengaluru', state: 'Karnataka', stationName: 'SMVT Bengaluru', stationCode: 'SMVB' },
  { city: 'Mysuru', state: 'Karnataka', stationName: 'Mysuru Junction', stationCode: 'MYS' },
  { city: 'Mangaluru', state: 'Karnataka', stationName: 'Mangaluru Central', stationCode: 'MAQ' },
  { city: 'Hubballi', state: 'Karnataka', stationName: 'SSS Hubballi Junction', stationCode: 'UBL' },
  { city: 'Belagavi', state: 'Karnataka', stationName: 'Belagavi Station', stationCode: 'BGM' },
  { city: 'Kalaburagi', state: 'Karnataka', stationName: 'Kalaburagi Junction', stationCode: 'KLBG' },
  { city: 'Udupi', state: 'Karnataka', stationName: 'Udupi Station', stationCode: 'UD' },

  // Kerala
  { city: 'Kochi', state: 'Kerala', stationName: 'Ernakulam Junction', stationCode: 'ERS' },
  { city: 'Kochi', state: 'Kerala', stationName: 'Ernakulam Town', stationCode: 'ERN' },
  { city: 'Thiruvananthapuram', state: 'Kerala', stationName: 'Thiruvananthapuram Central', stationCode: 'TVC' },
  { city: 'Kozhikode', state: 'Kerala', stationName: 'Kozhikode Main', stationCode: 'CLT' },
  { city: 'Thrissur', state: 'Kerala', stationName: 'Thrissur Station', stationCode: 'TCR' },
  { city: 'Alleppey', state: 'Kerala', stationName: 'Alappuzha Station', stationCode: 'ALLP' },
  { city: 'Kannur', state: 'Kerala', stationName: 'Kannur Station', stationCode: 'CAN' },

  // Madhya Pradesh
  { city: 'Bhopal', state: 'Madhya Pradesh', stationName: 'Bhopal Junction', stationCode: 'BPL' },
  { city: 'Bhopal', state: 'Madhya Pradesh', stationName: 'Rani Kamalapati (Habibganj)', stationCode: 'RKMP' },
  { city: 'Indore', state: 'Madhya Pradesh', stationName: 'Indore Junction', stationCode: 'INDB' },
  { city: 'Jabalpur', state: 'Madhya Pradesh', stationName: 'Jabalpur Junction', stationCode: 'JBP' },
  { city: 'Gwalior', state: 'Madhya Pradesh', stationName: 'Gwalior Junction', stationCode: 'GWL' },
  { city: 'Ujjain', state: 'Madhya Pradesh', stationName: 'Ujjain Junction', stationCode: 'UJN' },
  { city: 'Satna', state: 'Madhya Pradesh', stationName: 'Satna Junction', stationCode: 'STA' },
  { city: 'Khajuraho', state: 'Madhya Pradesh', stationName: 'Khajuraho Station', stationCode: 'KURJ' },

  // Maharashtra
  { city: 'Mumbai', state: 'Maharashtra', stationName: 'Chhatrapati Shivaji Maharaj Terminus', stationCode: 'CSMT' },
  { city: 'Mumbai', state: 'Maharashtra', stationName: 'Mumbai Central', stationCode: 'MMCT' },
  { city: 'Mumbai', state: 'Maharashtra', stationName: 'Lokmanya Tilak Terminus', stationCode: 'LTT' },
  { city: 'Mumbai', state: 'Maharashtra', stationName: 'Dadar Station', stationCode: 'DR' },
  { city: 'Mumbai', state: 'Maharashtra', stationName: 'Bandra Terminus', stationCode: 'BDTS' },
  { city: 'Pune', state: 'Maharashtra', stationName: 'Pune Junction', stationCode: 'PUNE' },
  { city: 'Nagpur', state: 'Maharashtra', stationName: 'Nagpur Junction', stationCode: 'NGP' },
  { city: 'Nashik', state: 'Maharashtra', stationName: 'Nashik Road', stationCode: 'NK' },
  { city: 'Chhatrapati Sambhajinagar (Aurangabad)', state: 'Maharashtra', stationName: 'Aurangabad Station', stationCode: 'AWB' },
  { city: 'Kolhapur', state: 'Maharashtra', stationName: 'SCSMT Kolhapur', stationCode: 'KOP' },
  { city: 'Solapur', state: 'Maharashtra', stationName: 'Solapur Junction', stationCode: 'SUR' },
  { city: 'Lonavala', state: 'Maharashtra', stationName: 'Lonavala Station', stationCode: 'LNL' },

  // Odisha
  { city: 'Bhubaneswar', state: 'Odisha', stationName: 'Bhubaneswar Station', stationCode: 'BBS' },
  { city: 'Puri', state: 'Odisha', stationName: 'Puri Railway Station', stationCode: 'PURI' },
  { city: 'Cuttack', state: 'Odisha', stationName: 'Cuttack Junction', stationCode: 'CTC' },
  { city: 'Rourkela', state: 'Odisha', stationName: 'Rourkela Junction', stationCode: 'ROU' },
  { city: 'Sambalpur', state: 'Odisha', stationName: 'Sambalpur Junction', stationCode: 'SBP' },

  // Rajasthan
  { city: 'Jaipur', state: 'Rajasthan', stationName: 'Jaipur Junction', stationCode: 'JP' },
  { city: 'Jodhpur', state: 'Rajasthan', stationName: 'Jodhpur Junction', stationCode: 'JU' },
  { city: 'Udaipur', state: 'Rajasthan', stationName: 'Udaipur City', stationCode: 'UDZ' },
  { city: 'Ajmer', state: 'Rajasthan', stationName: 'Ajmer Junction', stationCode: 'AII' },
  { city: 'Jaisalmer', state: 'Rajasthan', stationName: 'Jaisalmer Station', stationCode: 'JSM' },
  { city: 'Kota', state: 'Rajasthan', stationName: 'Kota Junction', stationCode: 'KOTA' },
  { city: 'Bikaner', state: 'Rajasthan', stationName: 'Bikaner Junction', stationCode: 'BKN' },

  // Tamil Nadu & Puducherry
  { city: 'Chennai', state: 'Tamil Nadu', stationName: 'MGR Chennai Central', stationCode: 'MAS' },
  { city: 'Chennai', state: 'Tamil Nadu', stationName: 'Chennai Egmore', stationCode: 'MS' },
  { city: 'Coimbatore', state: 'Tamil Nadu', stationName: 'Coimbatore Junction', stationCode: 'CBE' },
  { city: 'Madurai', state: 'Tamil Nadu', stationName: 'Madurai Junction', stationCode: 'MDU' },
  { city: 'Tiruchirappalli', state: 'Tamil Nadu', stationName: 'Tiruchirappalli Junction', stationCode: 'TPJ' },
  { city: 'Salem', state: 'Tamil Nadu', stationName: 'Salem Junction', stationCode: 'SA' },
  { city: 'Kanyakumari', state: 'Tamil Nadu', stationName: 'Kanyakumari Station', stationCode: 'CAPE' },
  { city: 'Puducherry', state: 'Puducherry', stationName: 'Puducherry Station', stationCode: 'PDY' },

  // Telangana
  { city: 'Hyderabad', state: 'Telangana', stationName: 'Secunderabad Junction', stationCode: 'SC' },
  { city: 'Hyderabad', state: 'Telangana', stationName: 'Hyderabad Deccan (Nampally)', stationCode: 'HYB' },
  { city: 'Hyderabad', state: 'Telangana', stationName: 'Kacheguda Station', stationCode: 'KCG' },
  { city: 'Warangal', state: 'Telangana', stationName: 'Warangal Station', stationCode: 'WL' },

  // Uttar Pradesh
  { city: 'Lucknow', state: 'Uttar Pradesh', stationName: 'Lucknow Charbagh', stationCode: 'LKO' },
  { city: 'Lucknow', state: 'Uttar Pradesh', stationName: 'Lucknow Junction', stationCode: 'LJN' },
  { city: 'Varanasi', state: 'Uttar Pradesh', stationName: 'Varanasi Junction (Cantt)', stationCode: 'BSB' },
  { city: 'Kanpur', state: 'Uttar Pradesh', stationName: 'Kanpur Central', stationCode: 'CNB' },
  { city: 'Prayagraj', state: 'Uttar Pradesh', stationName: 'Prayagraj Junction', stationCode: 'PRYJ' },
  { city: 'Agra', state: 'Uttar Pradesh', stationName: 'Agra Cantt', stationCode: 'AGC' },
  { city: 'Ayodhya', state: 'Uttar Pradesh', stationName: 'Ayodhya Dham Junction', stationCode: 'AY' },
  { city: 'Gorakhpur', state: 'Uttar Pradesh', stationName: 'Gorakhpur Junction', stationCode: 'GKP' },
  { city: 'Mathura', state: 'Uttar Pradesh', stationName: 'Mathura Junction', stationCode: 'MTJ' },
  { city: 'Jhansi', state: 'Uttar Pradesh', stationName: 'Virangana Lakshmibai Jhansi', stationCode: 'VGLJ' },
  { city: 'Bareilly', state: 'Uttar Pradesh', stationName: 'Bareilly Junction', stationCode: 'BE' },

  // Uttarakhand
  { city: 'Dehradun', state: 'Uttarakhand', stationName: 'Dehradun Terminal', stationCode: 'DDN' },
  { city: 'Haridwar', state: 'Uttarakhand', stationName: 'Haridwar Junction', stationCode: 'HW' },
  { city: 'Rishikesh', state: 'Uttarakhand', stationName: 'Yog Nagari Rishikesh', stationCode: 'YNRK' },
  { city: 'Nainital', state: 'Uttarakhand', stationName: 'Kathgodam Station', stationCode: 'KGM' },
  { city: 'Nainital', state: 'Uttarakhand', stationName: 'Lalkuan Junction', stationCode: 'LKU' },

  // West Bengal & Sikkim
  { city: 'Kolkata', state: 'West Bengal', stationName: 'Howrah Junction', stationCode: 'HWH' },
  { city: 'Kolkata', state: 'West Bengal', stationName: 'Sealdah Station', stationCode: 'SDAH' },
  { city: 'Kolkata', state: 'West Bengal', stationName: 'Kolkata Station (Chitpur)', stationCode: 'KOAA' },
  { city: 'Siliguri', state: 'West Bengal', stationName: 'New Jalpaiguri (NJP)', stationCode: 'NJP' },
  { city: 'Asansol', state: 'West Bengal', stationName: 'Asansol Junction', stationCode: 'ASN' },
  { city: 'Durgapur', state: 'West Bengal', stationName: 'Durgapur Station', stationCode: 'DGR' },
  { city: 'Kharagpur', state: 'West Bengal', stationName: 'Kharagpur Junction', stationCode: 'KGP' },
];

export const INDIAN_BUS_STANDS = [
  // Delhi NCR
  { city: 'New Delhi', state: 'Delhi', standName: 'Kashmere Gate ISBT', tag: 'ISBT' },
  { city: 'New Delhi', state: 'Delhi', standName: 'Anand Vihar ISBT', tag: 'ISBT' },
  { city: 'New Delhi', state: 'Delhi', standName: 'Sarai Kale Khan ISBT', tag: 'ISBT' },
  { city: 'Gurugram', state: 'Haryana', standName: 'IFFCO Chowk / Gurugram Bus Stand', tag: 'BUS STOP' },
  { city: 'Noida', state: 'Uttar Pradesh', standName: 'Sector 35 / Botanical Garden Bus Stop', tag: 'BUS STOP' },

  // Andhra Pradesh
  { city: 'Vijayawada', state: 'Andhra Pradesh', standName: 'Pandit Nehru Bus Station (PNBS)', tag: 'BUS STAND' },
  { city: 'Visakhapatnam', state: 'Andhra Pradesh', standName: 'Dwaraka Bus Station (RTC Complex)', tag: 'BUS STAND' },
  { city: 'Tirupati', state: 'Andhra Pradesh', standName: 'Tirupati Central Bus Stand', tag: 'BUS STAND' },
  { city: 'Rajahmundry', state: 'Andhra Pradesh', standName: 'Rajahmundry RTC Bus Stand', tag: 'BUS STAND' },

  // Assam & Northeast
  { city: 'Guwahati', state: 'Assam', standName: 'ISBT Betkuchi (Guwahati)', tag: 'ISBT' },
  { city: 'Guwahati', state: 'Assam', standName: 'Paltan Bazar Bus Stand', tag: 'BUS STAND' },
  { city: 'Shillong', state: 'Meghalaya', standName: 'Police Bazar / Polo Bus Stand', tag: 'BUS STAND' },
  { city: 'Itanagar', state: 'Arunachal Pradesh', standName: 'Itanagar APST Bus Station', tag: 'BUS STAND' },
  { city: 'Agartala', state: 'Tripura', standName: 'Nagerjala Bus Stand', tag: 'BUS STAND' },
  { city: 'Gangtok', state: 'Sikkim', standName: 'SNT Bus Stand (Gangtok)', tag: 'BUS STAND' },

  // Bihar
  { city: 'Patna', state: 'Bihar', standName: 'Patliputra ISBT (Bairiya)', tag: 'ISBT' },
  { city: 'Patna', state: 'Bihar', standName: 'Gandhi Maidan Bus Stand', tag: 'BUS STAND' },
  { city: 'Gaya', state: 'Bihar', standName: 'Gaya Bus Stand (Khatal More)', tag: 'BUS STAND' },
  { city: 'Muzaffarpur', state: 'Bihar', standName: 'Bairiya Bus Stand', tag: 'BUS STAND' },

  // Chandigarh & Punjab & Haryana
  { city: 'Chandigarh', state: 'Chandigarh', standName: 'ISBT Sector 43', tag: 'ISBT' },
  { city: 'Chandigarh', state: 'Chandigarh', standName: 'ISBT Sector 17', tag: 'ISBT' },
  { city: 'Amritsar', state: 'Punjab', standName: 'Amritsar ISBT (Shaheed Madan Lal Dhingra)', tag: 'ISBT' },
  { city: 'Ludhiana', state: 'Punjab', standName: 'Ludhiana ISBT', tag: 'ISBT' },
  { city: 'Jalandhar', state: 'Punjab', standName: 'Shaheed-e-Azam Bhagat Singh ISBT', tag: 'ISBT' },

  // Chhattisgarh
  { city: 'Raipur', state: 'Chhattisgarh', standName: 'ISBT Bhatagaon (Raipur)', tag: 'ISBT' },
  { city: 'Raipur', state: 'Chhattisgarh', standName: 'Pandri Bus Stand', tag: 'BUS STAND' },
  { city: 'Bilaspur', state: 'Chhattisgarh', standName: 'Bilaspur New Bus Stand', tag: 'BUS STAND' },

  // Goa
  { city: 'Panaji', state: 'Goa', standName: 'Kadamba (KTC) Bus Stand Panaji', tag: 'KTC HUB' },
  { city: 'North Goa', state: 'Goa', standName: 'Mapusa KTC Bus Stand', tag: 'KTC HUB' },
  { city: 'South Goa', state: 'Goa', standName: 'Margao KTC Bus Stand', tag: 'KTC HUB' },
  { city: 'North Goa', state: 'Goa', standName: 'Calangute / Baga Bus Stop', tag: 'BUS STOP' },

  // Gujarat
  { city: 'Ahmedabad', state: 'Gujarat', standName: 'Gita Mandir Central Bus Stand', tag: 'GSRTC' },
  { city: 'Ahmedabad', state: 'Gujarat', standName: 'Ranip Bus Port', tag: 'BUS STAND' },
  { city: 'Surat', state: 'Gujarat', standName: 'Surat Central GSRTC Bus Station', tag: 'GSRTC' },
  { city: 'Vadodara', state: 'Gujarat', standName: 'Vadodara Central Bus Port', tag: 'GSRTC' },
  { city: 'Rajkot', state: 'Gujarat', standName: 'Rajkot Shastri Maidan Bus Port', tag: 'GSRTC' },

  // Himachal Pradesh & J&K
  { city: 'Shimla', state: 'Himachal Pradesh', standName: 'ISBT Tutikandi (Shimla)', tag: 'ISBT' },
  { city: 'Manali', state: 'Himachal Pradesh', standName: 'Manali Private & HRTC Bus Stand', tag: 'BUS STAND' },
  { city: 'Dharamshala', state: 'Himachal Pradesh', standName: 'McLeod Ganj / Dharamshala Bus Stand', tag: 'BUS STAND' },
  { city: 'Jammu', state: 'Jammu and Kashmir', standName: 'General Bus Stand Jammu', tag: 'BUS STAND' },
  { city: 'Srinagar', state: 'Jammu and Kashmir', standName: 'Batamaloo / Parimpora Bus Stand', tag: 'BUS STAND' },

  // Jharkhand
  { city: 'Ranchi', state: 'Jharkhand', standName: 'Khadgarha Bus Stand (Birsa Munda)', tag: 'BUS STAND' },
  { city: 'Ranchi', state: 'Jharkhand', standName: 'ITI Bus Stand (Ranchi)', tag: 'BUS STAND' },
  { city: 'Ranchi', state: 'Jharkhand', standName: 'Ratu Road Bus Stop', tag: 'BUS STOP' },
  { city: 'Jamshedpur', state: 'Jharkhand', standName: 'Mango Bus Stand (Jamshedpur)', tag: 'BUS STAND' },
  { city: 'Dhanbad', state: 'Jharkhand', standName: 'Bartand Bus Stand', tag: 'BUS STAND' },
  { city: 'Bokaro', state: 'Jharkhand', standName: 'Naya More Bus Stand', tag: 'BUS STAND' },
  { city: 'Hazaribagh', state: 'Jharkhand', standName: 'Hazaribagh Bus Stand', tag: 'BUS STAND' },
  { city: 'Deoghar', state: 'Jharkhand', standName: 'Deoghar Private Bus Stand', tag: 'BUS STAND' },

  // Karnataka
  { city: 'Bengaluru', state: 'Karnataka', standName: 'Kempegowda Bus Station (Majestic)', tag: 'BMTC/KSRTC' },
  { city: 'Bengaluru', state: 'Karnataka', standName: 'Shantinagar Bus Station', tag: 'KSRTC' },
  { city: 'Bengaluru', state: 'Karnataka', standName: 'Satellite Bus Station (Mysore Rd)', tag: 'KSRTC' },
  { city: 'Bengaluru', state: 'Karnataka', standName: 'Electronic City / Madiwala Bus Stop', tag: 'BUS STOP' },
  { city: 'Mysuru', state: 'Karnataka', standName: 'Mysuru Suburban KSRTC Bus Stand', tag: 'KSRTC' },
  { city: 'Mangaluru', state: 'Karnataka', standName: 'Bejai KSRTC Bus Stand', tag: 'KSRTC' },
  { city: 'Hubballi', state: 'Karnataka', standName: 'Gokul Road Bus Terminal', tag: 'NWKRTC' },
  { city: 'Coorg', state: 'Karnataka', standName: 'Madikeri KSRTC Bus Stand', tag: 'KSRTC' },

  // Kerala
  { city: 'Kochi', state: 'Kerala', standName: 'Vyttila Mobility Hub', tag: 'KSRTC HUB' },
  { city: 'Kochi', state: 'Kerala', standName: 'Ernakulam KSRTC Bus Stand', tag: 'KSRTC' },
  { city: 'Thiruvananthapuram', state: 'Kerala', standName: 'Thampanoor Central Bus Station', tag: 'KSRTC' },
  { city: 'Kozhikode', state: 'Kerala', standName: 'Kozhikode KSRTC / Moffusil Bus Stand', tag: 'KSRTC' },
  { city: 'Munnar', state: 'Kerala', standName: 'Munnar KSRTC Bus Stand', tag: 'KSRTC' },
  { city: 'Alleppey', state: 'Kerala', standName: 'Alappuzha KSRTC Bus Stand', tag: 'KSRTC' },

  // Madhya Pradesh
  { city: 'Bhopal', state: 'Madhya Pradesh', standName: 'ISBT Habibganj (Bhopal)', tag: 'ISBT' },
  { city: 'Bhopal', state: 'Madhya Pradesh', standName: 'Nadra Bus Stand', tag: 'BUS STAND' },
  { city: 'Indore', state: 'Madhya Pradesh', standName: 'Sarwate Bus Stand', tag: 'BUS STAND' },
  { city: 'Indore', state: 'Madhya Pradesh', standName: 'AICTSL / Gangwal Bus Stand', tag: 'BUS STAND' },
  { city: 'Jabalpur', state: 'Madhya Pradesh', standName: 'ISBT Jabalpur (Deendayal Chowk)', tag: 'ISBT' },
  { city: 'Gwalior', state: 'Madhya Pradesh', standName: 'Gwalior Bus Stand', tag: 'BUS STAND' },

  // Maharashtra
  { city: 'Mumbai', state: 'Maharashtra', standName: 'Mumbai Central ST Bus Depot', tag: 'MSRTC' },
  { city: 'Mumbai', state: 'Maharashtra', standName: 'Dadar East Bus Stand', tag: 'BUS STOP' },
  { city: 'Mumbai', state: 'Maharashtra', standName: 'Borivali National Park Bus Stop', tag: 'BUS STOP' },
  { city: 'Mumbai', state: 'Maharashtra', standName: 'Sion / Vashi Highway Bus Stop', tag: 'BUS STOP' },
  { city: 'Pune', state: 'Maharashtra', standName: 'Swargate Bus Stand', tag: 'MSRTC' },
  { city: 'Pune', state: 'Maharashtra', standName: 'Shivajinagar / Wakdewadi Bus Stand', tag: 'MSRTC' },
  { city: 'Nagpur', state: 'Maharashtra', standName: 'Ganeshpeth Central Bus Stand', tag: 'MSRTC' },
  { city: 'Nashik', state: 'Maharashtra', standName: 'CBS / Thakkar Bazar Bus Stand', tag: 'MSRTC' },
  { city: 'Shirdi', state: 'Maharashtra', standName: 'Shirdi Bus Stand', tag: 'MSRTC' },
  { city: 'Lonavala', state: 'Maharashtra', standName: 'Lonavala ST Bus Stand', tag: 'MSRTC' },

  // Odisha
  { city: 'Bhubaneswar', state: 'Odisha', standName: 'Baramunda ISBT (BSABT)', tag: 'ISBT' },
  { city: 'Puri', state: 'Odisha', standName: 'Puri Bus Stand (Malatipatpur)', tag: 'BUS STAND' },
  { city: 'Cuttack', state: 'Odisha', standName: 'Netaji Bus Terminal (Badambadi)', tag: 'BUS STAND' },
  { city: 'Rourkela', state: 'Odisha', standName: 'Rourkela Bus Stand', tag: 'BUS STAND' },

  // Rajasthan
  { city: 'Jaipur', state: 'Rajasthan', standName: 'Sindhi Camp Central Bus Stand', tag: 'RSRTC' },
  { city: 'Jaipur', state: 'Rajasthan', standName: 'Narayan Singh Circle Bus Stop', tag: 'BUS STOP' },
  { city: 'Jodhpur', state: 'Rajasthan', standName: 'Paota / Rai Ka Bagh Bus Stand', tag: 'RSRTC' },
  { city: 'Udaipur', state: 'Rajasthan', standName: 'Udaipole Central Bus Stand', tag: 'RSRTC' },
  { city: 'Jaisalmer', state: 'Rajasthan', standName: 'Jaisalmer Roadways Bus Stand', tag: 'RSRTC' },
  { city: 'Ajmer', state: 'Rajasthan', standName: 'Ajmer Central Bus Stand', tag: 'RSRTC' },

  // Tamil Nadu & Puducherry
  { city: 'Chennai', state: 'Tamil Nadu', standName: 'CMBT (Koyambedu Bus Terminus)', tag: 'CMBT' },
  { city: 'Chennai', state: 'Tamil Nadu', standName: 'Kilambakkam (KCBT) Bus Terminus', tag: 'KCBT' },
  { city: 'Chennai', state: 'Tamil Nadu', standName: 'Madhavaram Mofussil Bus Terminus', tag: 'BUS STAND' },
  { city: 'Coimbatore', state: 'Tamil Nadu', standName: 'Gandhipuram Central Bus Stand', tag: 'BUS STAND' },
  { city: 'Madurai', state: 'Tamil Nadu', standName: 'Mattuthavani (MGR) Bus Stand', tag: 'BUS STAND' },
  { city: 'Ooty', state: 'Tamil Nadu', standName: 'Ooty Central Bus Stand', tag: 'BUS STAND' },
  { city: 'Puducherry', state: 'Puducherry', standName: 'Puducherry New Bus Stand', tag: 'BUS STAND' },

  // Telangana
  { city: 'Hyderabad', state: 'Telangana', standName: 'Mahatma Gandhi Bus Station (MGBS)', tag: 'TGSRTC' },
  { city: 'Hyderabad', state: 'Telangana', standName: 'Jubilee Bus Station (JBS)', tag: 'TGSRTC' },
  { city: 'Hyderabad', state: 'Telangana', standName: 'KPHB / Miyapur Bus Stop', tag: 'BUS STOP' },
  { city: 'Warangal', state: 'Telangana', standName: 'Hanamkonda Bus Station', tag: 'TGSRTC' },

  // Uttar Pradesh
  { city: 'Lucknow', state: 'Uttar Pradesh', standName: 'Alambagh ISBT', tag: 'ISBT' },
  { city: 'Lucknow', state: 'Uttar Pradesh', standName: 'Kaiserbagh Bus Stand', tag: 'UPSRTC' },
  { city: 'Varanasi', state: 'Uttar Pradesh', standName: 'Chaudhary Charan Singh Bus Stand (Cantt)', tag: 'UPSRTC' },
  { city: 'Agra', state: 'Uttar Pradesh', standName: 'ISBT Agra', tag: 'ISBT' },
  { city: 'Kanpur', state: 'Uttar Pradesh', standName: 'Jhakarkati Bus Stand', tag: 'UPSRTC' },
  { city: 'Prayagraj', state: 'Uttar Pradesh', standName: 'Civil Lines Bus Stand', tag: 'UPSRTC' },
  { city: 'Ayodhya', state: 'Uttar Pradesh', standName: 'Ayodhya Dham Bus Stand', tag: 'UPSRTC' },
  { city: 'Gorakhpur', state: 'Uttar Pradesh', standName: 'Gorakhpur Roadways Bus Stand', tag: 'UPSRTC' },

  // Uttarakhand
  { city: 'Dehradun', state: 'Uttarakhand', standName: 'ISBT Dehradun', tag: 'ISBT' },
  { city: 'Haridwar', state: 'Uttarakhand', standName: 'Haridwar Roadways Bus Stand', tag: 'BUS STAND' },
  { city: 'Rishikesh', state: 'Uttarakhand', standName: 'Rishikesh Bus Stand', tag: 'BUS STAND' },
  { city: 'Nainital', state: 'Uttarakhand', standName: 'Tallital / Haldwani Bus Stand', tag: 'BUS STAND' },

  // West Bengal
  { city: 'Kolkata', state: 'West Bengal', standName: 'Esplanade (Dharmatala) Bus Terminus', tag: 'BUS STAND' },
  { city: 'Kolkata', state: 'West Bengal', standName: 'Karunamoyee Bus Stand (Salt Lake)', tag: 'BUS STAND' },
  { city: 'Kolkata', state: 'West Bengal', standName: 'Babughat / Howrah Bus Stand', tag: 'BUS STAND' },
  { city: 'Siliguri', state: 'West Bengal', standName: 'Tenzing Norgay Central Bus Terminus', tag: 'BUS STAND' },
  { city: 'Durgapur', state: 'West Bengal', standName: 'Durgapur City Centre Bus Stand', tag: 'BUS STAND' },
  { city: 'Darjeeling', state: 'West Bengal', standName: 'Darjeeling Chowk Bazar Bus Stand', tag: 'BUS STAND' },
];

export function searchIndianLocations(query, { airportsOnly = false, limit = 15 } = {}) {
  const q = (query || '').trim().toLowerCase();

  // Build candidate pool: cities (+ states on non-flight tabs)
  const pool = airportsOnly
    ? INDIAN_LOCATIONS.filter((loc) => Boolean(loc.airportCode))
    : [
        ...INDIAN_LOCATIONS,
        ...INDIAN_STATES.map((state) => ({
          city: state,
          state: 'India (State / UT)',
          type: 'state',
        })),
      ];

  // Deduplicate by city+state+code
  const seen = new Set();
  const uniquePool = pool.filter((item) => {
    const key = `${item.city.toLowerCase()}|${item.state.toLowerCase()}|${item.airportCode || ''}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  if (!q) {
    // Show popular hubs immediately on focus
    const popular = ['New Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata', 'Ranchi', 'Goa', 'Jaipur', 'Kochi', 'Ahmedabad', 'Pune'];
    const featured = [];
    for (const name of popular) {
      const match = uniquePool.find((i) => i.city.toLowerCase() === name.toLowerCase() && (airportsOnly ? i.airportCode : true));
      if (match) featured.push(match);
    }
    return featured.slice(0, limit);
  }

  const scored = [];
  for (const item of uniquePool) {
    const city = item.city.toLowerCase();
    const state = item.state.toLowerCase();
    const airport = (item.airportName || '').toLowerCase();
    const code = (item.airportCode || '').toLowerCase();
    const matchAirportSub = q.length >= 2;

    let score = 0;
    if (code === q) score = 100;
    else if (city === q) score = 95;
    else if (city.startsWith(q)) score = 85;
    else if (code.startsWith(q)) score = 80;
    else if (state.startsWith(q)) score = 70;
    else if (matchAirportSub && airport.startsWith(q)) score = 60;
    else if (city.includes(q)) score = 50;
    else if (state.includes(q)) score = 40;
    else if (matchAirportSub && airport.includes(q)) score = 30;
    else if (code.includes(q)) score = 20;

    if (score > 0) {
      // Slight boost for airports so airport cities surface nicely
      if (item.airportCode) score += 2;
      if (item.type === 'city') score += 1;
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.item.city.localeCompare(b.item.city);
  });

  return scored.slice(0, limit).map((s) => s.item);
}

export function searchRailwayStations(query, { limit = 60 } = {}) {
  const q = (query || '').trim().toLowerCase();
  if (!q) {
    const popularCodes = ['NDLS', 'CSMT', 'HWH', 'SBC', 'MAS', 'SC', 'RNC', 'PNBE', 'JP', 'LKO', 'ADI', 'PUNE', 'BPL', 'GHY'];
    const featured = popularCodes
      .map((code) => INDIAN_RAILWAY_STATIONS.find((s) => s.stationCode === code))
      .filter(Boolean);
    return featured.slice(0, limit);
  }

  const scored = [];
  for (const s of INDIAN_RAILWAY_STATIONS) {
    const city = s.city.toLowerCase();
    const state = s.state.toLowerCase();
    const name = s.stationName.toLowerCase();
    const code = s.stationCode.toLowerCase();

    let score = 0;
    if (code === q) score = 100;
    else if (city === q) score = 95;
    else if (city.startsWith(q)) score = 85;
    else if (code.startsWith(q)) score = 80;
    else if (name.startsWith(q)) score = 75;
    else if (state.startsWith(q)) score = 70;
    else if (city.includes(q)) score = 50;
    else if (name.includes(q)) score = 45;
    else if (state.includes(q)) score = 40;
    else if (code.includes(q)) score = 30;

    if (score > 0) scored.push({ item: s, score });
  }

  scored.sort((a, b) => (b.score !== a.score ? b.score - a.score : a.item.city.localeCompare(b.item.city)));
  return scored.slice(0, limit).map((x) => x.item);
}

export function searchBusStands(query, { limit = 60 } = {}) {
  const q = (query || '').trim().toLowerCase();
  if (!q) {
    const popularStands = [
      'Kashmere Gate ISBT',
      'Mumbai Central ST Bus Depot',
      'Kempegowda Bus Station (Majestic)',
      'CMBT (Koyambedu Bus Terminus)',
      'Mahatma Gandhi Bus Station (MGBS)',
      'Esplanade (Dharmatala) Bus Terminus',
      'Khadgarha Bus Stand (Birsa Munda)',
      'Sindhi Camp Central Bus Stand',
      'Gita Mandir Central Bus Stand',
      'Swargate Bus Stand',
      'Alambagh ISBT',
      'ISBT Sector 43',
      'Kadamba (KTC) Bus Stand Panaji',
      'Vyttila Mobility Hub',
    ];
    const featured = popularStands
      .map((n) => INDIAN_BUS_STANDS.find((b) => b.standName === n))
      .filter(Boolean);
    return featured.slice(0, limit);
  }

  const scored = [];
  for (const b of INDIAN_BUS_STANDS) {
    const city = b.city.toLowerCase();
    const state = b.state.toLowerCase();
    const stand = b.standName.toLowerCase();
    const matchStandSub = q.length >= 2;

    let score = 0;
    if (city === q) score = 95;
    else if (city.startsWith(q)) score = 85;
    else if (stand.startsWith(q)) score = 80;
    else if (state.startsWith(q)) score = 70;
    else if (city.includes(q)) score = 50;
    else if (matchStandSub && stand.includes(q)) score = 45;
    else if (state.includes(q)) score = 40;

    if (score > 0) scored.push({ item: b, score });
  }

  scored.sort((a, b) => (b.score !== a.score ? b.score - a.score : a.item.city.localeCompare(b.item.city)));
  return scored.slice(0, limit).map((x) => x.item);
}

export function searchCitiesAndStates(query, { limit = 60 } = {}) {
  const q = (query || '').trim().toLowerCase();
  const seen = new Set();
  const pool = [];

  for (const loc of INDIAN_LOCATIONS) {
    const key = `${loc.city.toLowerCase()}|${loc.state.toLowerCase()}`;
    if (!seen.has(key)) {
      seen.add(key);
      pool.push({ city: loc.city, state: loc.state, type: loc.type });
    }
  }
  for (const state of INDIAN_STATES) {
    const key = `${state.toLowerCase()}|state`;
    if (!seen.has(key)) {
      seen.add(key);
      pool.push({ city: state, state: 'India (State / UT)', type: 'state' });
    }
  }

  if (!q) {
    const popular = ['New Delhi', 'Mumbai', 'Bengaluru', 'Hyderabad', 'Chennai', 'Kolkata', 'Ranchi', 'Goa', 'Jaipur', 'Kochi', 'Munnar', 'Manali', 'Nainital', 'Pune'];
    return popular
      .map((name) => pool.find((i) => i.city.toLowerCase() === name.toLowerCase()))
      .filter(Boolean)
      .slice(0, limit);
  }

  const scored = [];
  for (const item of pool) {
    const city = item.city.toLowerCase();
    const state = item.state.toLowerCase();
    let score = 0;
    if (city === q) score = 95;
    else if (city.startsWith(q)) score = 85;
    else if (state.startsWith(q)) score = 70;
    else if (city.includes(q)) score = 50;
    else if (state.includes(q)) score = 40;
    if (score > 0) scored.push({ item, score });
  }
  scored.sort((a, b) => (b.score !== a.score ? b.score - a.score : a.item.city.localeCompare(b.item.city)));
  return scored.slice(0, limit).map((x) => x.item);
}
