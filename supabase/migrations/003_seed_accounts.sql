INSERT INTO accounts (handle, name, category) VALUES
  -- Regulators & Government Officials
  ('ChairmanSelig', 'Mike Selig', 'regulator'),
  ('SECGov', 'U.S. SEC', 'regulator'),
  ('HesterPeirce', 'Hester Peirce', 'regulator'),
  ('BoHines', 'Bo Hines', 'regulator'),
  ('davidsacks47', 'David Sacks', 'regulator'),
  ('WhiteHouse', 'The White House', 'regulator'),
  ('howardlutnick', 'Howard Lutnick', 'regulator'),
  ('VP', 'JD Vance', 'regulator'),
  ('ADGlobalMarket', 'ADGM', 'regulator'),

  -- U.S. Legislators
  ('RepFrenchHill', 'French Hill', 'legislator'),
  ('FinancialCmte', 'Financial Services GOP', 'legislator'),
  ('USHouseFSC', 'House Financial Services Cmte', 'legislator'),
  ('SenLummis', 'Sen. Cynthia Lummis', 'legislator'),
  ('SenatorHagerty', 'Sen. Bill Hagerty', 'legislator'),
  ('SenRubenGallego', 'Sen. Ruben Gallego', 'legislator'),
  ('GOPMajorityWhip', 'Tom Emmer', 'legislator'),
  ('RoKhanna', 'Ro Khanna', 'legislator'),

  -- Policy Advocacy & Think Tanks
  ('BlockchainAssn', 'Blockchain Association', 'policy_org'),
  ('standwithcrypto', 'Stand With Crypto', 'policy_org'),
  ('NeerajKA', 'Neeraj K. Agrawal', 'policy_org'),
  ('valkenburgh', 'Peter Van Valkenburgh', 'policy_org'),
  ('amandatums', 'Amanda Tuminelli', 'policy_org'),
  ('KristinSmith', 'Kristin Smith', 'policy_org'),

  -- Crypto Lawyers (Private Practice / In-house)
  ('iampaulgrewal', 'Paul Grewal', 'lawyer'),
  ('katiebiber', 'Katie Biber', 'lawyer'),
  ('LindaJeng1', 'Linda Jeng', 'lawyer'),
  ('jchervinsky', 'Jake Chervinsky', 'lawyer'),
  ('BillHughesDC', 'Bill Hughes', 'lawyer'),
  ('s_alderoty', 'Stuart Alderoty', 'lawyer'),
  ('ammori', 'Marvin Ammori', 'lawyer'),
  ('kspaglia', 'Katrina Paglia', 'lawyer'),
  ('RebeccaRettig1', 'Rebecca Rettig', 'lawyer'),
  ('SH_Brennan', 'Sarah Brennan', 'lawyer'),
  ('TuongvyLe12', 'TuongVy Le', 'lawyer'),
  ('MTCoppel', 'Marisa Tashman Coppel', 'lawyer'),
  ('NYcryptolawyer', 'Lewis Cohen', 'lawyer'),
  ('MinarikLaw', 'Katherine Minarik', 'lawyer'),
  ('jolieyang', 'Jolie Yang', 'lawyer'),
  ('N0th1n3', 'Brian', 'lawyer'),
  ('lex_node', '_gabrielShapir0', 'lawyer'),
  ('zackbshapiro', 'Zack Shapiro', 'lawyer'),
  ('jnnylng', 'Jenny Leung', 'lawyer'),
  ('RSSH273', 'Rodrigo', 'lawyer'),
  ('JamisonSites', 'Jamison Sites', 'lawyer'),
  ('SGJohnsson', 'Scott Johnsson', 'lawyer'),
  ('KhurramDara', 'Khurram Dara', 'lawyer'),
  ('eva_shang', 'Eva Shang', 'lawyer'),
  ('JohnEDeaton1', 'John E Deaton', 'lawyer'),
  ('JohnReedStark', 'John Reed Stark', 'lawyer'),
  ('0xlawyoor', 'Seb 3.0', 'lawyer'),
  ('kakashiii111', 'Kakashii', 'lawyer'),

  -- Policy Roles at Firms
  ('mparker5102', 'Madison', 'policy_org'),
  ('ddisparte', 'Dante Disparte', 'policy_org'),
  ('milesjennings', 'miles jennings', 'lawyer'),
  ('nickpickles', 'Nick Pickles', 'policy_org'),
  ('danrobinson', 'Dan Robinson', 'lawyer'),
  ('SummerMersinger', 'Summer Mersinger', 'policy_org'),

  -- Academics & Analysts
  ('gabriel_weil', 'Gabriel Weil', 'academic'),
  ('angela_walch', 'Angela Walch', 'academic'),
  ('jessefried', 'Jesse Fried', 'academic'),
  ('RegulatoryJason', 'Jason Brett', 'academic'),
  ('NYCStein', 'Elliott Z. Stein', 'academic'),

  -- Journalists & Legal Media
  ('sander_lutz', 'Sander Lutz', 'journalist'),
  ('laurashin', 'Laura Shin', 'journalist'),
  ('EleanorTerrett', 'Eleanor Terrett', 'journalist'),
  ('CryptoLawUS', 'CryptoLaw', 'journalist')

ON CONFLICT (handle) DO NOTHING;
