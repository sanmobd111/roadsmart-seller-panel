'use client';
import { Document, Page, StyleSheet, Text, View } from '@react-pdf/renderer';

const styles = StyleSheet.create({
  page: { padding: 40, fontSize: 10, fontFamily: 'Helvetica' },
  header: { fontSize: 18, marginBottom: 20 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  column: { flexDirection: 'column' },
  sectionTitle: { fontWeight: 'bold', marginBottom: '10px' },
  divider: { borderTop: '1.3px solid #000000', marginVertical: 10 },
  divider2: { borderTop: '1px solid #f1f1f1', marginVertical: 5 },
});

export default function SlipPdfDocument() {
  return (
    <Document>
      <Page size='A4' style={styles.page}>
        <View style={styles.row}>
          <Text style={styles.header}>ORIBO</Text>
          <View style={styles.column}>
            <Text style={{ marginBottom: '6px' }}>Order #1002</Text>
            <Text style={{ marginBottom: '6px' }}>April 29, 2025</Text>
          </View>
        </View>

        <View style={styles.row}>
          <View>
            <Text style={styles.sectionTitle}>SHIP TO</Text>
            <Text style={{ marginBottom: '6px' }}>LIC MAT</Text>
            <Text style={{ marginBottom: '6px' }}>oRACLE</Text>
            <Text style={{ marginBottom: '6px' }}>Mwaleshi Road</Text>
            <Text style={{ marginBottom: '6px' }}>10101 Lusaka</Text>
            <Text style={{ marginBottom: '6px' }}>Zambia</Text>
          </View>

          <View>
            <Text style={styles.sectionTitle}>BILL TO</Text>
            <Text>No billing address</Text>
          </View>
          <View>
            <Text style={styles.sectionTitle}></Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <View>
            <Text style={{ ...styles.sectionTitle, marginBottom: '16px' }}>ITEMS</Text>
            <Text style={{ marginLeft: '32px', marginBottom: '8px' }}>2021 Toyota Hilux</Text>
            <Text style={{ marginLeft: '32px', marginBottom: '8px' }}>XEROZ 34T556Y7</Text>
          </View>

          <View>
            <Text style={{ ...styles.sectionTitle, marginBottom: '16px' }}>QUANTITY</Text>
            <Text>1 of 1</Text>
          </View>
        </View>

        <View style={styles.divider2} />

        <View>
          <Text style={{ margin: '8px 0px' }}>
            There are other items from your order not included in this shipment.
          </Text>
        </View>

        <View style={styles.divider} />

        <View>
          <Text style={{ textAlign: 'center', marginTop: '16px' }}>
            Thank you for shopping with us!
          </Text>
        </View>
        <View>
          <Text style={{ fontWeight: 800, marginTop: '16px', textAlign: 'center' }}>Oribo </Text>
          <Text style={{ textAlign: 'center', marginTop: '5px' }}>
            Manchinchi Road, 10101 Lusaka, Zambia
          </Text>
          <Text style={{ textAlign: 'center', marginTop: '5px' }}>
            dorcus@roadsmartsolutions.com
          </Text>
          <Text style={{ textAlign: 'center', marginTop: '5px' }}>fi6tce-ip.myshopify.com</Text>
        </View>
      </Page>
    </Document>
  );
}
