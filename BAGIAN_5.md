Bagaimana cara menangani retry?
Jawaban : Jika retry pada external API, dapat ditambahkan retries di dalam fungsi fetchExternalPost.

Bagaimana memastikan data tidak duplicate?
Jawaban : Dengan menambakan unique pada kolom external_id di tabel ExternalPost.
external_id = Column(Integer, unique=True, index=True)  

Tools apa yang bisa digunakan untuk monitoring?
Jawabvan : Dengan tools seperti Grafana atau Prometheus.