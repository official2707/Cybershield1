"""
collect_data.py
Capture packets in real time using scapy, extract features, and save to packets.csv for cyberattack detection.
Requires: scapy (pip install scapy), pandas
"""
from scapy.all import sniff, IP, TCP, UDP, rdpcap
import pandas as pd

def label_packet(packet_size, flag, protocol):
    # Simple rules for demonstration
    if protocol == 'TCP' and flag == 'SYN' and packet_size > 1000:
        return 'DDoS'
    elif protocol == 'TCP' and flag == 'ACK' and packet_size > 2000:
        return 'BruteForce'
    elif protocol == 'UDP' and packet_size < 700:
        return 'Malware'
    else:
        return 'Normal'

def extract_features_from_packet(pkt):
    src_ip = pkt[IP].src if IP in pkt else 'None'
    dst_ip = pkt[IP].dst if IP in pkt else 'None'
    protocol = 'TCP' if TCP in pkt else ('UDP' if UDP in pkt else 'None')
    packet_size = len(pkt)
    flag = 'None'
    if TCP in pkt:
        flags = pkt[TCP].flags
        if flags & 0x02:
            flag = 'SYN'
        elif flags & 0x10:
            flag = 'ACK'
    label = label_packet(packet_size, flag, protocol)
    return [src_ip, dst_ip, protocol, packet_size, flag, label]

def capture_and_save_packets(count=100, output_csv='packets.csv'):
    print(f"Capturing {count} packets...")
    packets = sniff(count=count)
    data = [extract_features_from_packet(pkt) for pkt in packets]
    df = pd.DataFrame(data, columns=['src_ip', 'dst_ip', 'protocol', 'packet_size', 'flag', 'label'])
    df.to_csv(output_csv, index=False)
    print(f"Saved {len(df)} packets to {output_csv}")

if __name__ == "__main__":
    capture_and_save_packets(count=100, output_csv='packets.csv')

def pcap_to_csv(pcap_path: str, output_csv: str = 'packets_from_pcap.csv') -> str:
    """Read a pcap/pcapng file and extract features into a CSV compatible with the model.

    The output CSV contains the columns: src_ip,dst_ip,protocol,packet_size,flag
    """
    print(f"Converting pcap {pcap_path} -> {output_csv}")
    packets = rdpcap(pcap_path)
    rows = []
    for pkt in packets:
        try:
            row = extract_features_from_packet(pkt)
            # extract_features_from_packet returns [src,dst,protocol,packet_size,flag,label]
            rows.append(row[:5])
        except Exception:
            # skip malformed packets
            continue
    df = pd.DataFrame(rows, columns=['src_ip', 'dst_ip', 'protocol', 'packet_size', 'flag'])
    df.to_csv(output_csv, index=False)
    print(f"Wrote {len(df)} feature rows to {output_csv}")
    return output_csv
