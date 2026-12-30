<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20261229182000 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Use the composite queue index expected by Symfony Messenger 7.4.';
    }

    public function isTransactional(): bool
    {
        return false;
    }

    public function up(Schema $schema): void
    {
        $this->addSql('ALTER TABLE messenger_messages
            ADD INDEX IDX_75EA56E0FB7336F0E3BD61CE16BA31DBBF396750 (queue_name, available_at, delivered_at, id),
            DROP INDEX IDX_75EA56E0FB7336F0,
            DROP INDEX IDX_75EA56E0E3BD61CE,
            DROP INDEX IDX_75EA56E016BA31DB');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('ALTER TABLE messenger_messages
            ADD INDEX IDX_75EA56E0FB7336F0 (queue_name),
            ADD INDEX IDX_75EA56E0E3BD61CE (available_at),
            ADD INDEX IDX_75EA56E016BA31DB (delivered_at),
            DROP INDEX IDX_75EA56E0FB7336F0E3BD61CE16BA31DBBF396750');
    }
}
